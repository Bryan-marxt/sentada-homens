import sys, os, json, subprocess, re, time
sys.argv = ['x']; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build as B
from build import *
P = 'plano'; os.makedirs(P, exist_ok=True)
TOKEN = os.environ['CLIPE_TOKEN']
FN = 'https://ahliaembcalfrpmauwpk.supabase.co/functions/v1/receber-clipe'
def up(f, nome):
    r = subprocess.check_output(['curl', '-s', '-X', 'POST', '-H', f'x-clipe-token: {TOKEN}', '--data-binary', f'@{f}', f'{FN}?pasta=CHR_AD001&nome={nome}'])
    d = json.loads(r); assert d.get('ok'), d; return d['url']
def base(segs_names, audio, out):
    parts = []
    for i, (n, a, b, d) in enumerate(segs_names):
        src = lipclip(n, 'lip/H3_01.mp4'); o = f'{P}/b_{n}.mp4'
        run(f'ffmpeg -v error -y -stream_loop -1 -i "{src}" -t {d:.3f} -vf "scale=720:1309,crop=720:1280:0:20,setsar=1,fps=30,format=yuv420p" -an -c:v libx264 -crf 22 -preset veryfast {o}')
        parts.append(o)
    open(f'{P}/l.txt', 'w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
    run(f'ffmpeg -v error -y -f concat -safe 0 -i {P}/l.txt -i {audio} -map 0:v -map 1:a -c:v libx264 -crf 25 -preset veryfast -c:a aac -b:a 128k -shortest -movflags +faststart {out}')
    return dur(out)
ts = int(time.time())
# corpo base = BODY + CTA
run(f'ffmpeg -v error -y -i aud/BODY.mp3 -i aud/CTA.mp3 -filter_complex "[0:a][1:a]concat=n=2:v=0:a=1" -ar 48000 {P}/corpo.wav')
cseg = [x for x in SEGS if x[0].split('_')[0] in ('BODY', 'CTA')]
cdur = base(cseg, f'{P}/corpo.wav', f'{P}/BASE_CORPO.mp4'); curl = up(f'{P}/BASE_CORPO.mp4', f'BASE_CORPO_{ts}.mp4'); print('corpo', cdur, flush=True)
bd = dur('aud/BODY.mp3')
# body inserts (shared)
ins = []
for i, (ph, d, src, ss, crop) in enumerate(BODY):
    o = f'{P}/ins_{i}.mp4'; fit(src, ss, d, crop, 720, 1280, o)
    ins.append((at('BODY', ph) - 0.05, d, up(o, f'INS_{i:02d}_{ts}.mp4')))
plan = {'anuncio': 'CHR AD001', 'versoes': {}, 'sem_lipsync': [], 'criada_em': time.strftime('%Y-%m-%dT%H:%M:%S+00:00', time.gmtime())}
def leg(words):
    out, cur = [], []
    for w in words:
        cur.append(w); txt = ' '.join(x[2] for x in cur)
        if len(cur) >= 3 or w[2][-1:] in '.,?!:' or len(txt) > 15: out.append(cur); cur = []
    if cur: out.append(cur)
    L = []
    for i, c in enumerate(out):
        a, b = c[0][0], c[-1][1]
        if i + 1 < len(out): b = max(min(out[i + 1][0][0], b + 0.4), a + 0.2)
        L.append({'t': ' '.join(x[2] for x in c), 'ini': round(a, 3), 'fim': round(b, 3), 'p': [{'w': x[2], 'ini': round(x[0], 3)} for x in c]})
    return L
for hook in ('H1', 'H2', 'H3'):
    hseg = [x for x in SEGS if x[0].split('_')[0] == hook]
    hd = base(hseg, f'aud/{hook}.mp3', f'{P}/BASE_{hook}.mp4'); hurl = up(f'{P}/BASE_{hook}.mp4', f'BASE_{hook}_{ts}.mp4')
    ov, tr = [], []
    hb = HOOK[hook]
    for i, (ph, src, ss, crop) in enumerate(hb):
        a = at(hook, ph) if i else 0.0
        b = at(hook, hb[i + 1][0]) if i + 1 < len(hb) else hd
        o = f'{P}/div_{hook}_{i}.mp4'; fit(src, ss, b - a, crop, 720, 1280, o)
        ov.append({'tipo': 'dividida', 'ini': round(a, 3), 'fim': round(b, 3), 'src': up(o, f'DIV_{hook}_{i}_{ts}.mp4'), 'de': 0.0, 'take_pos': '50% 50%'})
    for a, d, u in ins:
        ov.append({'tipo': 'insert', 'ini': round(hd + a, 3), 'fim': round(hd + a + d, 3), 'src': u, 'de': 0.0, 'take_pos': '50% 50%'}); tr.append({'t': round(hd + a, 3), 'tipo': 'flash'})
    c0 = hd + bd
    ov.append({'tipo': 'seta', 'ini': round(c0, 3), 'fim': round(hd + cdur, 3), 'texto': ['TAP "LEARN MORE"']})
    words = [(a, b, w) for a, b, w in WORDS[hook]] + [(a + hd, b + hd, w) for a, b, w in WORDS['BODY']] + [(a + c0, b + c0, w) for a, b, w in WORDS['CTA']]
    zooms, cortes, t = [], [{'ini': 0.0, 'escala': 1.0}], hd; k = 0
    while t < hd + cdur - 1:
        e = min(t + 2.3, hd + cdur)
        if k % 2: zooms.append({'ini': round(t, 3), 'fim': round(e, 3), 'escala': 1.12})
        cortes.append({'ini': round(t, 3), 'escala': 1.0}); t = e; k += 1
    plan['versoes'][hook] = {'fps': 30, 'cenas': [{'src': hurl, 'dur': hd}, {'src': curl, 'dur': cdur}], 'overlays': ov, 'legendas': leg(words),
        'mudos': [], 'zooms': zooms, 'cortes': cortes, 'transicoes': [{'t': round(hd, 3), 'tipo': 'flash'}] + tr, 'sfx': [], 'trilha': None, 'faixa': None,
        'final': {'dur': 0.0}, 'enquadramento': '50% 28%',
        'legenda_estilo': {'cor': '#ffffff', 'destaque': '#ffe228', 'contorno': 'contorno', 'contorno_cor': '#000000', 'maiusculas': True, 'tamanho': 62, 'altura': 0.65}}
    print(hook, hd, flush=True)
json.dump(plan, open(f'{P}/plano.json', 'w'), ensure_ascii=False)
print('PLANO', up(f'{P}/plano.json', f'plano_{ts}.json'))
