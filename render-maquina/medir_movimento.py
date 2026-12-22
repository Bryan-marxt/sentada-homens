#!/usr/bin/env python3
"""Medidor de movimento para criativos com vídeo de IA (Igor 22/12: "muitos contêm falhas, os movimentos param do nada,
e a revisão não tá pegando isso").

Uso: python3 medir_movimento.py VIDEO.mp4 PASTA_SAIDA [--rotulo "SDA AD742 H1 V2"]

Mede quadro a quadro (30 qps, 144x256, cinza) e marca, dentro de cada plano (entre cortes):
  - PARADA: o movimento cai para menos de 20% do normal do plano por 0,3 s ou mais e depois volta (ou o plano termina
    parado) = "o movimento para do nada";
  - CONGELADO: 3+ quadros iguais seguidos num plano que se mexe (quadro repetido/travado);
  - SALTO: pico de diferença sem troca de cena (mesmo cenário) = teleporte/emenda de geração/quadro fantasma;
  - FIM_PARADO: o plano de movimento termina com 0,5 s+ parado antes do corte.
Gera movimento.json (eventos e planos), grafico.png (curva de movimento com cortes e eventos) e uma tira 4x4 a 8 qps
(2 s em volta) de cada evento. Não julga: quem olha as tiras decide se é defeito.
"""
import json, os, subprocess, sys
import numpy as np

W, H, FPS = 144, 256, 30


def ler_quadros(video):
    cmd = ["ffmpeg", "-v", "error", "-i", video, "-vf", f"fps={FPS},scale={W}:{H},format=gray", "-f", "rawvideo", "-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    n = len(raw) // (W * H)
    return np.frombuffer(raw[: n * W * H], dtype=np.uint8).reshape(n, H, W).astype(np.float32)


def hist(f):
    h, _ = np.histogram(f, bins=32, range=(0, 256))
    return h / max(h.sum(), 1)


def runs(mask, minimo):
    """Trechos [ini, fim) onde mask é True por pelo menos `minimo` quadros."""
    out, ini = [], None
    for i, v in enumerate(list(mask) + [False]):
        if v and ini is None:
            ini = i
        elif not v and ini is not None:
            if i - ini >= minimo:
                out.append((ini, i))
            ini = None
    return out


def analisar(fr):
    n = len(fr)
    d = np.zeros(n, np.float32)            # diferença média do quadro inteiro
    hd = np.zeros(n, np.float32)           # diferença de histograma (troca de cena)
    for t in range(1, n):
        d[t] = np.abs(fr[t] - fr[t - 1]).mean()
        hd[t] = 0.5 * np.abs(hist(fr[t]) - hist(fr[t - 1])).sum()
    # cortes: pico forte de diferença com troca de histograma
    cortes = [0]
    for t in range(1, n):
        viz = np.median(d[max(1, t - 15): t + 15]) + 0.5
        if d[t] > max(10.0, 4 * viz) and hd[t] > 0.25 and t - cortes[-1] >= 6:
            cortes.append(t)
    cortes.append(n)
    planos, eventos = [], []
    for a, b in zip(cortes[:-1], cortes[1:]):
        if b - a < 12:
            continue
        seg = fr[a:b]
        # região que se mexe no plano (ignora texto/caixas paradas por cima)
        std = seg.std(axis=0)
        masc = std > max(4.0, np.percentile(std, 60))
        if masc.sum() < 200:
            masc = std > np.percentile(std, 80)
        dm = np.array([0.0] + [np.abs(seg[i][masc] - seg[i - 1][masc]).mean() for i in range(1, len(seg))], np.float32)
        corpo = dm[2:-2] if len(dm) > 8 else dm
        m = float(np.median(corpo)) if len(corpo) else 0.0
        tipo = "movimento" if m >= 0.8 else "estatico"
        # quadros repetidos dentro do plano (meia taxa = "movimento travado", ex.: câmera lenta feita repetindo quadro)
        corpo_pico = dm[1:][dm[1:] > np.percentile(dm[1:], 50)] if len(dm) > 3 else dm
        ref = float(np.median(corpo_pico)) if len(corpo_pico) else 0.0
        rep = float(np.mean(dm[1:] < max(0.12 * ref, 0.15))) if len(dm) > 1 else 0.0
        planos.append({"ini_s": round(a / FPS, 2), "fim_s": round(b / FPS, 2), "mov_mediano": round(m, 2), "tipo": tipo,
                       "repetidos_pct": round(100 * rep)})
        if ref >= 0.8:
            lim = max(0.12 * ref, 0.15)
            janelas = []
            for k in range(1, len(dm) - FPS + 1, FPS // 2):
                janelas.append((k, float(np.mean(dm[k:k + FPS] < lim))))
            ini = None
            for k, r in janelas + [(len(dm), 0.0)]:
                if r >= 0.4 and ini is None:
                    ini, pcts = k, [r]
                elif r >= 0.4:
                    pcts.append(r)
                elif ini is not None:
                    fim = min(k + FPS // 2, len(dm))
                    eventos.append({"tipo": "MEIA_TAXA", "ini_s": round((a + ini) / FPS, 2), "fim_s": round((a + fim) / FPS, 2),
                                    "repetidos_pct": round(100 * max(pcts)), "dur_s": round((fim - ini) / FPS, 2)})
                    ini = None
        if tipo != "movimento":
            continue
        # PARADA no meio do plano
        baixo = dm < max(0.2 * m, 0.25)
        for i, j in runs(baixo, 9):
            if i <= 2:
                continue
            ev = "FIM_PARADO" if j >= len(dm) - 1 else "PARADA"
            if ev == "FIM_PARADO" and j - i < 15:
                continue
            eventos.append({"tipo": ev, "ini_s": round((a + i) / FPS, 2), "fim_s": round((a + j) / FPS, 2),
                            "dur_s": round((j - i) / FPS, 2), "mov_plano": round(m, 2)})
        # CONGELADO: quadros idênticos
        for i, j in runs(d[a + 1:b] < 0.05, 3):
            eventos.append({"tipo": "CONGELADO", "ini_s": round((a + 1 + i) / FPS, 2), "fim_s": round((a + 1 + j) / FPS, 2),
                            "dur_s": round((j - i) / FPS, 2)})
        # SALTO: pico sem troca de cena dentro do plano
        for i in range(3, len(dm) - 1):
            if dm[i] > max(6.0, 4 * m) and hd[a + i] <= 0.25:
                eventos.append({"tipo": "SALTO", "ini_s": round((a + i) / FPS, 2), "fim_s": round((a + i + 1) / FPS, 2),
                                "pico": round(float(dm[i]), 1), "mov_plano": round(m, 2)})
    return d, cortes, planos, eventos


def grafico(d, cortes, eventos, saida, rotulo):
    try:
        from PIL import Image, ImageDraw
    except ImportError:
        return None
    n = len(d)
    larg, alt, mg = 1600, 360, 40
    img = Image.new("RGB", (larg, alt), "white")
    g = ImageDraw.Draw(img)
    top = max(8.0, float(np.percentile(d, 99)))
    x = lambda t: mg + (larg - 2 * mg) * t / max(n - 1, 1)
    y = lambda v: alt - mg - (alt - 2 * mg) * min(v, top) / top
    cores = {"PARADA": (230, 120, 0), "FIM_PARADO": (200, 160, 0), "CONGELADO": (0, 90, 220), "SALTO": (220, 0, 0),
             "MEIA_TAXA": (140, 0, 200)}
    for e in eventos:
        g.rectangle([x(e["ini_s"] * FPS), mg, max(x(e["fim_s"] * FPS), x(e["ini_s"] * FPS) + 3), alt - mg], fill=tuple(
            int(c * 0.25 + 255 * 0.75) for c in cores[e["tipo"]]))
    for c in cortes[1:-1]:
        g.line([x(c), mg, x(c), alt - mg], fill=(150, 150, 150))
    g.line([(x(t), y(float(d[t]))) for t in range(n)], fill=(0, 0, 0), width=1)
    for s in range(0, int(n / FPS) + 1):
        g.text((x(s * FPS) - 4, alt - mg + 6), str(s), fill=(0, 0, 0))
    g.text((mg, 10), f"{rotulo}  |  cinza = corte  laranja = PARADA  amarelo = FIM_PARADO  azul = CONGELADO  vermelho = SALTO  roxo = MEIA_TAXA",
           fill=(0, 0, 0))
    caminho = os.path.join(saida, "grafico.png")
    img.save(caminho)
    return caminho


def tira(video, t, saida, nome):
    ini = max(0.0, t - 1.0)
    caminho = os.path.join(saida, nome)
    base = f"fps=8,scale=270:-2"
    txt = ",drawtext=text='%{pts\\:hms}':x=4:y=4:fontsize=18:fontcolor=yellow:box=1:boxcolor=black@0.6"
    for vf in (base + txt + f",tile=4x4", base + ",tile=4x4"):
        r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{ini:.2f}", "-t", "2", "-i", video, "-vf",
                            vf.replace("%{pts\\:hms}", "%{pts\\:hms\\:" + f"{ini:.2f}" + "}"), "-frames:v", "1", caminho])
        if r.returncode == 0 and os.path.exists(caminho):
            return caminho
    return None


def tira30(video, t, saida, nome):
    caminho = os.path.join(saida, nome)
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{max(0.0, t):.2f}", "-t", "1", "-i", video, "-vf",
                        "fps=30,scale=216:-2,drawtext=text='%{n}':x=4:y=4:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=6x5",
                        "-frames:v", "1", caminho])
    if r.returncode != 0:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{max(0.0, t):.2f}", "-t", "1", "-i", video, "-vf",
                        "fps=30,scale=216:-2,tile=6x5", "-frames:v", "1", caminho])
    return caminho if os.path.exists(caminho) else None


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    video, saida = sys.argv[1], sys.argv[2]
    rotulo = sys.argv[sys.argv.index("--rotulo") + 1] if "--rotulo" in sys.argv else os.path.basename(video)
    os.makedirs(saida, exist_ok=True)
    fr = ler_quadros(video)
    d, cortes, planos, eventos = analisar(fr)
    g = grafico(d, cortes, eventos, saida, rotulo)
    tiras = []
    meia = [e for e in eventos if e["tipo"] == "MEIA_TAXA"]
    if meia:
        e = max(meia, key=lambda x: x["dur_s"])
        p = tira30(video, (e["ini_s"] + e["fim_s"]) / 2 - 0.5, saida, "meia_taxa_30qps.jpg")
        if p:
            e["tira"] = os.path.basename(p)
    eventos_tira = [e for e in eventos if e["tipo"] != "MEIA_TAXA"]
    for k, e in enumerate(eventos_tira[:12]):
        p = tira(video, (e["ini_s"] + e["fim_s"]) / 2, saida, f"evento_{k + 1:02d}_{e['tipo'].lower()}.jpg")
        if p:
            e["tira"] = os.path.basename(p)
            tiras.append(p)
    res = {"video": rotulo, "duracao_s": round(len(fr) / FPS, 2), "cortes_s": [round(c / FPS, 2) for c in cortes[1:-1]],
           "planos": planos, "eventos": eventos, "grafico": os.path.basename(g) if g else None,
           "resumo": {t: sum(1 for e in eventos if e["tipo"] == t) for t in ("PARADA", "FIM_PARADO", "CONGELADO", "SALTO", "MEIA_TAXA")}}
    json.dump(res, open(os.path.join(saida, "movimento.json"), "w"), ensure_ascii=False, indent=1)
    print(json.dumps(res["resumo"], ensure_ascii=False), len(planos), "planos")


if __name__ == "__main__":
    main()
