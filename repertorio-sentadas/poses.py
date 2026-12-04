"""Gera vídeos de esqueleto (padrão OpenPose COCO-18) de cada sentada do repertório.
Servem de vídeo de controle (pose) para Wan VACE / Fun Control / Wan Animate no WanGP:
a IA segue o esqueleto e não inventa a posição.
Uso: python poses.py [saida_dir]   -> <id>.mp4 (controle, fundo preto) + repertorio_preview.mp4 (grade com nomes)
"""
import math, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H, FPS, SEC = 480, 832, 24, 5
BED = 610          # linha da cama / assento
S = 0.8            # escala dos segmentos
TORSO, HEAD, UARM, FARM, THIGH, SHIN = 120, 34, 62, 58, 96, 92

LIMBS = [(1,2),(1,5),(2,3),(3,4),(5,6),(6,7),(1,8),(8,9),(9,10),(1,11),(11,12),(12,13),(1,0),(0,14),(14,16),(0,15),(15,17)]
COLORS = [(255,0,0),(255,85,0),(255,170,0),(255,255,0),(170,255,0),(85,255,0),(0,255,0),(0,255,85),(0,255,170),
          (0,255,255),(0,170,255),(0,85,255),(0,0,255),(85,0,255),(170,0,255),(255,0,255),(255,0,170),(255,0,85)]

def v(a, b, t):  return (a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t)
def add(a, b):   return (a[0]+b[0], a[1]+b[1])
def pol(ang, L): return (math.sin(ang)*L, -math.cos(ang)*L)   # ang 0 = pra cima, + = pra direita

def ik(root, target, l1, l2, bend):
    """2 ossos: devolve (meio, ponta). bend=+1/-1 escolhe o lado da dobra."""
    dx, dy = target[0]-root[0], target[1]-root[1]
    d = max(1e-3, min(math.hypot(dx, dy), l1+l2-1e-3))
    a = math.atan2(dy, dx)
    c = max(-1, min(1, (l1*l1 + d*d - l2*l2) / (2*l1*d)))
    m = (root[0] + l1*math.cos(a + bend*math.acos(c)), root[1] + l1*math.sin(a + bend*math.acos(c)))
    end = (root[0] + d*math.cos(a), root[1] + d*math.sin(a))
    return m, end

def body(hip, lean, face, knees, ankles, hands, elbow_bend=1, depth=6):
    """hip: quadril; lean: inclinação do tronco (rad, + = pra onde ela olha); face: +1 olha pra direita, -1 esquerda.
    knees/ankles/hands: (perto_da_camera, longe). Devolve os 18 pontos."""
    neck = add(hip, pol(lean*face, TORSO))
    nose = add(neck, pol(lean*face + face*0.5, HEAD))
    k = [None]*18
    k[0], k[1] = nose, neck
    dz = (0, -depth*0.3)
    k[2], k[5] = add(neck, (-depth*face*0.5, 2)), add(neck, (depth*face*0.5, -2))
    k[8], k[11] = add(hip, (-depth*face*0.5, 2)), add(hip, (depth*face*0.5, -2))
    for i, (sh, el, wr) in enumerate([(2,3,4),(5,6,7)]):
        k[el], k[wr] = ik(k[sh], hands[i], UARM, FARM, elbow_bend*face)
    k[9], k[12] = knees
    k[10], k[13] = ankles
    eye = add(nose, (-face*4, -5)); k[14], k[15] = add(eye, (0, 2)), add(eye, (0, -2))
    ear = add(nose, (-face*16, -6)); k[16], k[17] = ear, add(ear, (2, -2))
    return k

def man_lying(knees_up=False, hands=None, hip=(260, BED-8)):
    neck = (hip[0]-TORSO, hip[1]); nose = (neck[0]-HEAD*0.9, neck[1]-8)
    if knees_up: kn, an = (hip[0]+70, hip[1]-62), (hip[0]+128, BED)
    else:        kn, an = (hip[0]+THIGH, hip[1]+2), (hip[0]+THIGH+SHIN, BED)
    k = [None]*18; k[0], k[1] = nose, neck
    k[2], k[5] = add(neck, (0, 4)), add(neck, (0, -4)); k[8], k[11] = add(hip, (0, 4)), add(hip, (0, -4))
    hands = hands or [(neck[0]+30, BED), (neck[0]+40, BED-4)]
    for sh, el, wr, h in [(2,3,4,hands[0]),(5,6,7,hands[1])]:
        k[el], k[wr] = ik(k[sh], h, UARM, FARM, 1)
    k[9], k[12] = add(kn, (0, 3)), add(kn, (0, -3)); k[10], k[13] = add(an, (0, 3)), add(an, (0, -3))
    k[14], k[15] = add(nose, (2, -6)), add(nose, (2, -10)); k[16], k[17] = add(nose, (14, -6)), add(nose, (14, -9))
    return k

def man_seated(face=1, hip=(240, BED-60), hands=None, lean=-0.05, cross=False):
    neck = add(hip, pol(lean*face, TORSO)); nose = add(neck, pol(lean*face + face*0.5, HEAD))
    if cross: kn, an = (hip[0]+face*70, hip[1]+10), (hip[0]+face*20, hip[1]+20)
    else:     kn, an = (hip[0]+face*THIGH, hip[1]+4), (hip[0]+face*THIGH, hip[1]+4+SHIN)
    k = [None]*18; k[0], k[1] = nose, neck
    k[2], k[5] = add(neck, (-3, 2)), add(neck, (3, -2)); k[8], k[11] = add(hip, (-3, 2)), add(hip, (3, -2))
    hands = hands or [(hip[0]+face*40, hip[1]), (hip[0]+face*44, hip[1]-4)]
    for sh, el, wr, h in [(2,3,4,hands[0]),(5,6,7,hands[1])]:
        k[el], k[wr] = ik(k[sh], h, UARM, FARM, face)
    k[9], k[12] = add(kn, (0, 3)), add(kn, (0, -3)); k[10], k[13] = add(an, (0, 3)), add(an, (0, -3))
    eye = add(nose, (-face*4, -5)); k[14], k[15] = add(eye, (0, 2)), add(eye, (0, -2))
    ear = add(nose, (-face*16, -6)); k[16], k[17] = ear, add(ear, (2, -2))
    return k

# ---------- movimentos (fase p de 0 a 1 por ciclo) ----------
def bob(p, amp):    return (0, -amp*(0.5-0.5*math.cos(2*math.pi*p)))           # sobe e desce
def rock(p, amp):   return (amp*math.sin(2*math.pi*p), 0)                       # vai e vem
def circle(p, amp): return (amp*math.cos(2*math.pi*p), amp*0.45*math.sin(2*math.pi*p))  # rebolado em círculo

# ---------- repertório ----------
def p_classica(p):        # de frente pra ele, ajoelhada, tronco reto, sobe e desce
    hip = add((262, BED-40), bob(p, 34))
    m = man_lying(hands=[add(hip, (6, 8)), add(hip, (12, 4))])
    w = body(hip, 0.08, -1, [(232, BED-4), (238, BED-8)], [(318, BED), (324, BED-4)],
             [(170, BED-18), (178, BED-22)])
    return m, w

def p_costas(p):          # de costas pra ele (olhando pros pés), mãos nas coxas dele
    hip = add((258, BED-40), bob(p, 30))
    m = man_lying(hands=[add(hip, (-4, 10)), add(hip, (2, 6))])
    w = body(hip, 0.25, 1, [(292, BED-4), (298, BED-8)], [(210, BED), (216, BED-4)],
             [(318, BED-14), (326, BED-18)])
    return m, w

def p_agachada(p):        # de cócoras, pés apoiados na cama, sobe e desce grande
    hip = add((262, BED-52), bob(p, 46))
    m = man_lying(hands=[add(hip, (0, 12)), add(hip, (8, 8))])
    an = [(236, BED), (244, BED-4)]
    kn = [ik(hip, an[0], THIGH*0.9, SHIN*0.9, 1)[0], ik(hip, an[1], THIGH*0.9, SHIN*0.9, 1)[0]]
    w = body(hip, 0.05, -1, kn, an, [add(kn[0], (6, -4)), add(kn[1], (10, -6))])
    return m, w

def p_frente(p):          # inclinada pra frente, mãos na cama ao lado dos ombros dele, vai e vem
    hip = add((268, BED-34), rock(p, 16))
    m = man_lying(hands=[add(hip, (4, 6)), add(hip, (10, 2))])
    w = body(hip, 0.95, -1, [(236, BED-4), (242, BED-8)], [(320, BED), (326, BED-4)],
             [(150, BED-2), (158, BED-6)], elbow_bend=-1)
    return m, w

def p_tras(p):            # inclinada pra trás, mãos nos joelhos dele (ele com joelhos dobrados), balanço
    hip = add((262, BED-40), rock(p, 12)); hip = add(hip, bob(p, 10))
    m = man_lying(knees_up=True, hands=[add(hip, (0, 10)), add(hip, (6, 6))])
    w = body(hip, -0.55, -1, [(230, BED-4), (236, BED-8)], [(316, BED), (322, BED-4)],
             [(328, BED-66), (334, BED-70)])
    return m, w

def p_rebolado(p):        # de frente, tronco reto, quadril desenha círculo
    hip = add((262, BED-42), circle(p, 16))
    m = man_lying(hands=[add(hip, (6, 8)), add(hip, (12, 4))])
    w = body(hip, 0.05, -1, [(232, BED-4), (238, BED-8)], [(318, BED), (324, BED-4)],
             [add(hip, (-8, -70)), add(hip, (-4, -76))])          # mãos no cabelo
    return m, w

def p_lotus(p):           # ele sentado de pernas cruzadas, ela no colo de frente, abraçados, balanço
    mh = (200, BED-14)
    m0 = man_seated(face=1, hip=mh, lean=0.0, cross=True)
    hip = add((244, BED-40), rock(p, 9)); hip = add(hip, bob(p, 8))
    m = man_seated(face=1, hip=mh, lean=0.0, cross=True, hands=[add(hip, (2, -40)), add(hip, (8, -44))])
    w = body(hip, 0.12, -1, [(196, BED-30), (204, BED-34)], [(150, BED-14), (156, BED-18)],
             [add(m0[1], (-14, 4)), add(m0[1], (-8, 0))])
    return m, w

def p_cadeira(p):         # ele sentado na cadeira/sofá, ela de frente no colo, pés no chão, sobe e desce
    mh = (170, BED-150)
    hip = add((222, BED-176), bob(p, 26))
    m = man_seated(face=1, hip=mh, hands=[add(hip, (0, 6)), add(hip, (6, 2))])
    w = body(hip, 0.06, -1, [(250, BED-150), (256, BED-154)], [(254, BED-60), (260, BED-64)],
             [add(m[1], (2, 2)), add(m[1], (8, -2))])
    return m, w

def p_cadeira_costas(p):  # ele sentado, ela de costas no colo, mãos nos joelhos dele
    mh = (170, BED-150)
    hip = add((214, BED-176), bob(p, 24))
    m = man_seated(face=1, hip=mh, hands=[add(hip, (-2, 8)), add(hip, (4, 4))])
    w = body(hip, 0.35, 1, [(290, BED-150), (296, BED-154)], [(300, BED-60), (306, BED-64)],
             [(262, BED-150), (268, BED-154)])
    return m, w

REPERTORIO = [
    ("01_classica", "Clássica de frente", p_classica, 1.0),
    ("02_de_costas", "De costas", p_costas, 1.0),
    ("03_agachada", "Agachada (cócoras)", p_agachada, 0.8),
    ("04_inclinada_frente", "Inclinada pra frente", p_frente, 1.4),
    ("05_inclinada_tras", "Inclinada pra trás", p_tras, 0.9),
    ("06_rebolado", "Rebolado em círculo", p_rebolado, 0.7),
    ("07_lotus", "Lótus (no colo, abraçados)", p_lotus, 0.8),
    ("08_cadeira_frente", "Na cadeira, de frente", p_cadeira, 1.0),
    ("09_cadeira_costas", "Na cadeira, de costas", p_cadeira_costas, 1.0),
]

def draw(img, k, alpha=1.0):
    d = ImageDraw.Draw(img)
    for i, (a, b) in enumerate(LIMBS):
        c = tuple(int(x*alpha) for x in COLORS[i])
        d.line([k[a], k[b]], fill=c, width=7)
    for i, pt in enumerate(k):
        c = tuple(int(x*alpha) for x in COLORS[i])
        d.ellipse([pt[0]-5, pt[1]-5, pt[0]+5, pt[1]+5], fill=c)

def draw_manequim(img, k, cor, cab=26):
    d = ImageDraw.Draw(img)
    for (a, b), wd in [((1,8),34),((1,11),34),((8,9),26),((9,10),20),((11,12),26),((12,13),20),
                       ((2,3),16),((3,4),13),((5,6),16),((6,7),13),((1,0),14)]:
        d.line([k[a], k[b]], fill=cor, width=wd)
        for pt in (k[a], k[b]): d.ellipse([pt[0]-wd/2, pt[1]-wd/2, pt[0]+wd/2, pt[1]+wd/2], fill=cor)
    d.ellipse([k[0][0]-cab/2, k[0][1]-cab/2, k[0][0]+cab/2, k[0][1]+cab/2], fill=cor)

def frames_manequim(fn, speed, cadeira=False):
    for f in range(FPS*SEC):
        m, w = fn(((f / FPS) * speed) % 1.0)
        img = Image.new("RGB", (W, H), (245, 240, 235))
        d = ImageDraw.Draw(img)
        if cadeira: d.rectangle([90, BED-150+10, 200, BED], fill=(150, 110, 80))
        else: d.rectangle([20, BED+6, W-20, BED+40], fill=(200, 185, 170))
        draw_manequim(img, m, (70, 110, 170))
        draw_manequim(img, w, (225, 95, 130))
        yield img

def frames(fn, speed):
    for f in range(FPS*SEC):
        p = (f / FPS) * speed
        m, w = fn(p % 1.0)
        img = Image.new("RGB", (W, H))
        draw(img, m, 0.75)      # homem um pouco mais escuro: a IA entende que são 2 pessoas
        draw(img, w, 1.0)
        yield img

def write(path, imgs, w=W, h=H):
    pr = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}",
                           "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "16", path],
                          stdin=subprocess.PIPE)
    for im in imgs: pr.stdin.write(np.asarray(im).tobytes())
    pr.stdin.close(); pr.wait()

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    os.makedirs(out, exist_ok=True)
    allf = {}
    for pid, nome, fn, sp in REPERTORIO:
        fr = list(frames(fn, sp)); allf[pid] = (nome, fr)
        write(os.path.join(out, pid + ".mp4"), fr)
        print("ok", pid)
    man = {}
    for pid, nome, fn, sp in REPERTORIO:
        man[pid] = (nome, list(frames_manequim(fn, sp, "cadeira" in pid)))
        write(os.path.join(out, pid + "_manequim.mp4"), man[pid][1])
    allf = man
    # grade 3x3 de prévia com nomes
    try: font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 26)
    except Exception: font = ImageFont.load_default()
    tw, th = W//2, H//2
    def grid():
        for f in range(FPS*SEC):
            g = Image.new("RGB", (tw*3, th*3), (20, 20, 20))
            for i, (pid, (nome, fr)) in enumerate(allf.items()):
                t = fr[f].crop((0, 200, W, 200+H//2+140)).resize((tw, th))
                g.paste(t, ((i % 3)*tw, (i//3)*th))
                ImageDraw.Draw(g).text(((i % 3)*tw+8, (i//3)*th+6), f"{i+1}. " + nome.split(" (")[0].replace("Inclinada pra ", "Inclin. ").replace("Na cadeira, ", "Cadeira ").replace("Rebolado em círculo", "Rebolado").replace("Clássica de frente", "Clássica"), fill=(40, 30, 30), font=font)
            yield g
    write(os.path.join(out, "repertorio_preview.mp4"), grid(), tw*3, th*3)
    print("ok preview")
