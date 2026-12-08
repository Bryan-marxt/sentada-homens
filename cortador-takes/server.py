#!/usr/bin/env python3
"""Cortador de Takes: servidor local (127.0.0.1) que serve a página e exporta com ffmpeg.

Nada sai do computador: o servidor só escuta em 127.0.0.1, exige um token gerado a cada
início e só entrega arquivos que você mesmo escolheu ou arrastou.
Compatível com Python 3.9+ (só biblioteca padrão).
"""
import json
import os
import re
import secrets
import shutil
import signal
import subprocess
import sys
import tempfile
import threading
import time
import unicodedata
import urllib.parse
import urllib.request
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
PORT = int(os.environ.get("CORTADOR_PORT", "8765"))
HOST = "127.0.0.1"
# Dados de cada pessoa ficam fora da pasta do programa (assim a pasta pode ser enviada para a equipe)
IS_MAC = sys.platform == "darwin"
DATA_DIR = os.environ.get("CORTADOR_DATA") or os.path.expanduser(
    "~/Library/Application Support/Cortador de Takes" if IS_MAC else "~/.local/share/cortador-takes")
os.makedirs(DATA_DIR, exist_ok=True)
STATE_FILE = os.path.join(DATA_DIR, "estado.json")
HISTORY_FILE = os.path.join(DATA_DIR, "historico.json")
THUMBS_DIR = os.path.join(DATA_DIR, "miniaturas")
_OLD_STATE = os.path.join(HERE, ".estado.json")
if not os.environ.get("CORTADOR_DATA") and os.path.exists(_OLD_STATE) and not os.path.exists(STATE_FILE):
    shutil.move(_OLD_STATE, STATE_FILE)
DEFAULT_OUT = os.path.expanduser("~/Movies/Cortes de Takes")
UPLOAD_DIR = os.path.join(tempfile.gettempdir(), "cortador-takes-uploads")
VIDEO_EXT = {".mp4", ".mov", ".m4v", ".mkv", ".webm", ".avi", ".mts", ".m2ts", ".3gp", ".mpg", ".mpeg"}

# Formatos de saída: (largura, altura) com o lado curto em 1080.
FORMATS = {"9:16": (1080, 1920), "1:1": (1080, 1080), "4:5": (1080, 1350), "16:9": (1920, 1080)}


def find_bin(name):
    extra = [os.path.join(HERE, "bin"), os.path.expanduser("~/.local/bin"), "/opt/homebrew/bin", "/usr/local/bin"]
    path = os.pathsep.join(extra + [os.environ.get("PATH", "")])
    return shutil.which(name, path=path)


FFMPEG = find_bin("ffmpeg")
FFPROBE = find_bin("ffprobe")
import importlib.util  # noqa: E402
if importlib.util.find_spec("yt_dlp"):  # pacote junto do Python (versão da equipe e o venv)
    YTDLP_CMD = [sys.executable, "-m", "yt_dlp"]
else:
    _yt = find_bin("yt-dlp")
    YTDLP_CMD = [_yt] if _yt else None
YTDLP = YTDLP_CMD
# Melhor qualidade para exportar (evita AV1, que este Mac decodifica devagar) e uma versão leve para a prévia
BEST_FMT = "bv*[vcodec!^=av01][height<=?2160]+ba/b[vcodec!^=av01]/bv*+ba/b"
PREVIEW_FMT = ("bv*[vcodec^=avc1][height<=?480]+ba[acodec^=mp4a]/b[vcodec^=avc1][height<=?480]/"
               "bv*[vcodec!^=av01][height<=?480]+ba/b[height<=?480]/wv*+wa/w/b")

# Estado guardado em .estado.json (só neste Mac, permissão 600): o token, a pasta de saída
# e os arquivos já localizados. Assim uma aba que ficou aberta continua funcionando
# depois de fechar e abrir o Cortador de novo.
def load_state():
    try:
        with open(STATE_FILE) as f:
            st = json.load(f)
    except Exception:  # noqa: BLE001
        st = {}
    st.setdefault("token", secrets.token_urlsafe(24))
    st.setdefault("out_dir", DEFAULT_OUT)
    st.setdefault("media", {})
    st.setdefault("recent_dirs", [])
    st.setdefault("remote", {})
    st.setdefault("session", [])
    st["media"] = {k: v for k, v in st["media"].items() if os.path.isfile(v)}
    return st


STATE = load_state()
TOKEN = STATE["token"]
MEDIA = STATE["media"]  # id -> caminho real no disco (só o que foi escolhido/arrastado)
MEDIA_LOCK = threading.Lock()
REMOTE = STATE["remote"]  # id -> {url, title, duration, w, h}
REMOTE_RT = {}  # id -> estado da prévia (só enquanto o Cortador está aberto)


def save_state():
    with MEDIA_LOCK:
        data = json.dumps(STATE, ensure_ascii=False, indent=1)
    tmp = STATE_FILE + ".tmp"
    fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w") as f:
        f.write(data)
    os.replace(tmp, STATE_FILE)


def register(path):
    with MEDIA_LOCK:
        for k, v in MEDIA.items():
            if v == path:
                return k
        mid = secrets.token_hex(8)
        MEDIA[mid] = path
    save_state()
    return mid


def remember_dir(d):
    rd = [x for x in STATE["recent_dirs"] if x != d]
    STATE["recent_dirs"] = [d] + rd[:9]


def even(n):
    n = int(round(n))
    return max(2, n - (n % 2))


def probe(path, pre=None):
    """Dimensões já com rotação aplicada, duração, cor e se tem áudio."""
    cmd = [FFPROBE, "-v", "error", "-print_format", "json", "-show_streams", "-show_format"] + (pre or [path])
    out = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
    if out.returncode != 0:
        raise RuntimeError("ffprobe não conseguiu ler o arquivo: " + out.stderr.strip()[-300:])
    data = json.loads(out.stdout)
    v = next((s for s in data.get("streams", []) if s.get("codec_type") == "video"), None)
    if not v:
        raise RuntimeError("O arquivo não tem vídeo.")
    w, h = int(v["width"]), int(v["height"])
    rot = 0
    for sd in v.get("side_data_list", []) or []:
        if "rotation" in sd:
            rot = int(float(sd["rotation"]))
    if "rotate" in (v.get("tags") or {}):
        rot = int(float(v["tags"]["rotate"]))
    if abs(rot) % 180 == 90:
        w, h = h, w
    has_audio = any(s.get("codec_type") == "audio" for s in data.get("streams", []))
    dur = float(data.get("format", {}).get("duration") or v.get("duration") or 0)
    return {
        "w": w, "h": h, "duration": dur, "has_audio": has_audio,
        "trc": v.get("color_transfer") or "", "prim": v.get("color_primaries") or "",
        "matrix": v.get("color_space") or "",
        "fps": v.get("avg_frame_rate") if v.get("avg_frame_rate") not in (None, "0/0") else v.get("r_frame_rate"),
    }


def output_size(fmt, src_w, src_h, crop_w_frac, crop_h_frac):
    """Lado curto = 1080, ou menor se o vídeo original for menor que 1080."""
    src_short = min(src_w, src_h)
    if fmt in FORMATS:
        ow, oh = FORMATS[fmt]
    else:  # original
        cw, ch = src_w * crop_w_frac, src_h * crop_h_frac
        if cw <= ch:
            ow, oh = 1080, 1080 * ch / cw
        else:
            ow, oh = 1080 * cw / ch, 1080
    short = min(ow, oh)
    if src_short < short:
        k = src_short / short
        ow, oh = ow * k, oh * k
    return even(ow), even(oh)


def build_cmd(job, info, out_path):
    c = job["crop"]  # frações do quadro exibido: x, y, w, h
    fx, fy, fw, fh = [max(0.0, min(1.0, float(c[k]))) for k in ("x", "y", "w", "h")]
    ow, oh = output_size(job["format"], info["w"], info["h"], fw, fh)
    start = max(0.0, float(job["start"]))
    end = float(job["end"])
    if info["duration"]:
        end = min(end, info["duration"])
    dur = max(0.05, end - start)
    speed = max(0.25, min(4.0, float(job.get("speed") or 1)))
    want_audio = bool(job.get("audio", True)) and info["has_audio"]

    vf = [
        "crop=w=trunc(iw*{fw:.6f}/2)*2:h=trunc(ih*{fh:.6f}/2)*2:x=trunc(iw*{fx:.6f}):y=trunc(ih*{fy:.6f}):exact=1".format(
            fw=fw, fh=fh, fx=fx, fy=fy),
        "scale={}:{}:flags=lanczos".format(ow, oh),
    ]
    hdr = info["trc"] in ("arib-std-b67", "smpte2084")
    if hdr:  # HDR do iPhone (HLG/PQ) convertido para SDR, senão a cor fica lavada
        prim = info["prim"] or "bt2020"
        matrix = info["matrix"] if info["matrix"] in ("bt2020nc", "bt2020c") else "bt2020nc"
        vf += [
            "zscale=tin={}:pin={}:min={}:t=linear:npl=100".format(info["trc"], prim, matrix),
            "format=gbrpf32le", "zscale=p=bt709", "tonemap=tonemap=hable:desat=0",
            "zscale=t=bt709:m=bt709:r=tv",
        ]
    vf += ["setsar=1", "format=yuv420p"]
    if abs(speed - 1) > 1e-3:  # mesmo trecho, passando mais rápido ou mais devagar
        vf.insert(0, "setpts=(PTS-STARTPTS)/{:.4f}".format(speed))
    trim_local = bool(job.get("trim_local"))
    if trim_local:  # corte exato quadro a quadro (lê o pedaço do começo, sem pular)
        vf.insert(0, "trim=start={:.3f}:duration={:.3f},setpts=PTS-STARTPTS".format(start, dur))

    # -t antes do -i: limita o trecho lido do original; a velocidade muda só a duração final
    cmd = [FFMPEG, "-hide_banner", "-nostdin", "-y"]
    amap = "0:a:0"
    if trim_local:
        cmd += ["-i", job["path"]]
    elif job.get("inputs"):  # vídeo da internet: lê só o trecho direto do site
        vin, ain = job["inputs"]
        cmd += input_args(vin, start, dur)
        if ain:
            cmd += input_args(ain, start, dur)
            amap = "1:a:0"
    else:
        cmd += ["-ss", "%.3f" % start, "-t", "%.3f" % dur, "-i", job["path"]]
    cmd += ["-map", "0:v:0"]
    if want_audio:
        cmd += ["-map", amap]
    cmd += ["-vf", ",".join(vf),
            "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-profile:v", "high"]
    if hdr:
        cmd += ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709"]
    if abs(speed - 1) > 1e-3 and info.get("fps"):
        cmd += ["-fps_mode", "cfr", "-r", info["fps"]]  # mantém a taxa de quadros do original
    if want_audio:
        af = []
        if trim_local:
            af.append("atrim=start={:.3f}:duration={:.3f},asetpts=PTS-STARTPTS".format(start, dur))
        if abs(speed - 1) > 1e-3:
            af.append(atempo_chain(speed))  # acelera/desacelera sem mudar o tom da voz
        if af:
            cmd += ["-af", ",".join(af)]
        cmd += ["-c:a", "aac", "-b:a", "256k"]
    else:
        cmd += ["-an"]
    cmd += ["-movflags", "+faststart", "-map_metadata", "-1",
            "-progress", "pipe:1", "-nostats", out_path]
    return cmd, dur / speed, (ow, oh)


def atempo_chain(speed):
    parts = []
    while speed < 0.5:
        parts.append("atempo=0.5")
        speed /= 0.5
    parts.append("atempo=%.4f" % speed)
    return "asetpts=PTS-STARTPTS," + ",".join(parts)


# ---------------------------------------------------------------- vídeos da internet (yt-dlp)
def ytdlp_json(url, fmt):
    if not YTDLP:
        raise RuntimeError("yt-dlp não encontrado neste Mac.")
    r = subprocess.run(YTDLP_CMD + ["-J", "--no-playlist", "--no-warnings", "-f", fmt, url],
                       capture_output=True, text=True, timeout=180)
    if r.returncode != 0:
        msg = [l for l in r.stderr.strip().splitlines() if l.strip()]
        raise RuntimeError((msg[-1] if msg else "falhou").replace("ERROR: ", ""))
    return json.loads(r.stdout)


def _cookie_header(f):
    raw = f.get("cookies") or ""
    attrs = {"domain", "path", "expires", "secure", "httponly", "max-age", "samesite"}
    pairs = []
    for part in raw.split(";"):
        part = part.strip()
        if "=" in part and part.split("=", 1)[0].strip().lower() not in attrs:
            pairs.append(part)
    return "; ".join(pairs)


def stream_inputs(d):
    """Endereços diretos do vídeo e do áudio escolhidos pelo yt-dlp."""
    fmts = d.get("requested_formats") or [d]
    v = next((f for f in fmts if f.get("vcodec") not in (None, "none")), fmts[0])
    a = next((f for f in fmts if f is not v and f.get("acodec") not in (None, "none")), None)
    has_audio = a is not None or v.get("acodec") not in (None, "none")

    def inp(f):
        h = dict(f.get("http_headers") or {})
        ck = _cookie_header(f)
        if ck:
            h["Cookie"] = ck
        return {"url": f["url"], "headers": h, "protocol": f.get("protocol") or ""}
    return inp(v), (inp(a) if a else None), v, has_audio


def input_args(i, start=None, dur=None):
    if i.get("trim_local"):  # pedaço local: lê do começo e descarta até o ponto (exato)
        args = ["-i", i["url"]]
        if start is not None:
            args += ["-ss", "%.3f" % start]
        if dur is not None:
            args += ["-t", "%.3f" % dur]
        return args
    args = []
    if i["headers"]:
        args += ["-headers", "".join("%s: %s\r\n" % (k, v) for k, v in i["headers"].items())]
    if "m3u8" in i["protocol"]:
        args += ["-live_start_index", "0"]  # lista sem fim marcado: começa do início, não do "ao vivo"
    elif i["url"].startswith("http"):
        args += ["-reconnect", "1", "-reconnect_streamed", "1", "-reconnect_delay_max", "5"]
    if start is not None:
        args += ["-ss", "%.3f" % start]
    if dur is not None:
        args += ["-t", "%.3f" % dur]
    return args + ["-i", i["url"]]


def remote_info(d):
    vin, ain, vf, has_audio = stream_inputs(d)
    w, h = vf.get("width"), vf.get("height")
    info = {"w": w, "h": h, "duration": float(d.get("duration") or 0), "has_audio": has_audio,
            "trc": "", "prim": "", "matrix": "", "fps": str(vf.get("fps")) if vf.get("fps") else None}
    if not (w and h):
        p = probe(None, input_args(vin))
        info.update(w=p["w"], h=p["h"], fps=p.get("fps"), duration=info["duration"] or p["duration"])
    return vin, ain, info


def open_link(url):
    d = ytdlp_json(url, BEST_FMT)
    _, _, info = remote_info(d)
    rid = secrets.token_hex(8)
    REMOTE[rid] = {"url": url, "title": d.get("title") or "video", "duration": info["duration"],
                   "w": info["w"], "h": info["h"]}
    save_state()
    REMOTE_RT[rid] = {"status": "preparando", "progress": 0.0, "media": None, "error": None}
    threading.Thread(target=make_remote_preview, args=(rid,), daemon=True).start()
    return rid


def make_remote_preview(rid):
    """Baixa uma versão leve (até 480p) só para mexer na tela, com o próprio yt-dlp (rápido em
    qualquer site). O corte final vem do site na melhor qualidade."""
    rt = REMOTE_RT[rid]
    try:
        os.makedirs(UPLOAD_DIR, exist_ok=True)
        base = os.path.join(UPLOAD_DIR, "link_%s" % rid)
        for fn in os.listdir(UPLOAD_DIR):
            if fn.startswith("link_%s" % rid):
                os.remove(os.path.join(UPLOAD_DIR, fn))
        cmd = YTDLP_CMD + ["--no-playlist", "--no-warnings", "--newline", "--no-part", "-f", PREVIEW_FMT,
               "--merge-output-format", "mp4", "--ffmpeg-location", os.path.dirname(FFMPEG),
               "--progress-template", "download:PCT %(progress._percent_str)s",
               "-o", base + ".%(ext)s", REMOTE[rid]["url"]]
        p = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, bufsize=1)
        err = []
        threading.Thread(target=lambda: [err.append(l) or err.__delitem__(slice(0, -20)) for l in p.stderr],
                         daemon=True).start()
        parts, last = 0, 0.0
        for line in p.stdout:
            if line.startswith("PCT"):
                try:
                    pct = float(line.split()[1].rstrip("%")) / 100
                except (IndexError, ValueError):
                    continue
                if pct + 0.2 < last:  # começou a segunda parte (áudio)
                    parts += 1
                last = pct
                rt["progress"] = min(0.99, pct if parts == 0 else 0.9 + pct * 0.09)
        if p.wait() != 0:
            msg = [l for l in err if l.strip()]
            raise RuntimeError((msg[-1] if msg else "falhou").replace("ERROR: ", "").strip())
        outs = [os.path.join(UPLOAD_DIR, fn) for fn in os.listdir(UPLOAD_DIR)
                if fn.startswith("link_%s." % rid)]
        if not outs:
            raise RuntimeError("A prévia não foi gerada.")
        rt.update(status="pronto", progress=1.0, media=register(max(outs, key=os.path.getsize)))
    except Exception as e:  # noqa: BLE001
        rt.update(status="erro", error=str(e))


def _ssl_ctx():
    import ssl
    try:
        import certifi
        return ssl.create_default_context(cafile=certifi.where())
    except Exception:  # noqa: BLE001
        return ssl.create_default_context()


SSL_CTX = _ssl_ctx()


def _http_get(url, headers, timeout=60):
    req = urllib.request.Request(url, headers=headers or {})
    with urllib.request.urlopen(req, timeout=timeout, context=SSL_CTX) as r:
        return r.read()


def fetch_hls_section(inp, start, end, dest, margin=3.0):
    """Baixa só os pedaços (segmentos) do HLS que cobrem o trecho e junta num arquivo local.
    Devolve o tempo (na linha do tempo do vídeo) em que o arquivo local começa.
    Mais exato que pedir para o ffmpeg pular dentro do HLS, que em alguns sites erra o ponto."""
    hdr = inp["headers"]
    text = _http_get(inp["url"], hdr).decode("utf-8", "replace")
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    if any(l.startswith("#EXT-X-STREAM-INF") for l in lines):  # lista mestra: pega a primeira variante
        var = next(lines[i + 1] for i, l in enumerate(lines) if l.startswith("#EXT-X-STREAM-INF"))
        inp = dict(inp, url=urllib.parse.urljoin(inp["url"], var))
        return fetch_hls_section(inp, start, end, dest, margin)
    for l in lines:
        if l.startswith("#EXT-X-KEY") and "METHOD=NONE" not in l:
            raise RuntimeError("hls com criptografia")
        if l.startswith("#EXT-X-BYTERANGE"):
            raise RuntimeError("hls com byterange")
    init, segs, t, dur = None, [], 0.0, None
    for l in lines:
        if l.startswith("#EXT-X-MAP"):
            m = re.search(r'URI="([^"]+)"', l)
            if m:
                init = urllib.parse.urljoin(inp["url"], m.group(1))
        elif l.startswith("#EXTINF:"):
            dur = float(l[8:].split(",")[0])
        elif not l.startswith("#") and dur is not None:
            segs.append((t, dur, urllib.parse.urljoin(inp["url"], l)))
            t += dur
            dur = None
    pick = [s for s in segs if s[0] + s[1] > start - margin and s[0] < end + margin]
    if not pick:
        raise RuntimeError("trecho fora do vídeo")
    with open(dest, "wb") as f:
        if init:
            f.write(_http_get(init, hdr))
        for _, _, u in pick:
            for attempt in range(3):
                try:
                    f.write(_http_get(u, hdr))
                    break
                except Exception:  # noqa: BLE001
                    if attempt == 2:
                        raise
    return pick[0][0]


def _gray_frames(cmd_in, t, dur, fps=10, size=(48, 27)):
    w, h = size
    cmd = [FFMPEG, "-hide_banner", "-loglevel", "error", "-nostdin"] + cmd_in(t, dur) + [
        "-an", "-vf", "fps=%d,scale=%d:%d,format=gray" % (fps, w, h), "-f", "rawvideo", "-"]
    out = subprocess.run(cmd, capture_output=True, timeout=240).stdout
    n = w * h
    return [out[i:i + n] for i in range(0, len(out) - n + 1, n)]


def link_offset(rid, vin, fmt_id, start, end, base=0.0):
    """Alguns sites têm a versão leve (prévia) e a de alta qualidade deslocadas no tempo.
    Mede o deslocamento comparando os quadros e devolve quanto somar ao tempo marcado."""
    # mede toda vez: em alguns sites o deslocamento muda a cada vez que o vídeo é pedido
    rt = REMOTE_RT.get(rid) or {}
    prev = MEDIA.get(rt.get("media") or "")
    if not prev or not os.path.isfile(prev):
        cands = [os.path.join(UPLOAD_DIR, f) for f in os.listdir(UPLOAD_DIR)
                 if f.startswith("link_%s." % rid)] if os.path.isdir(UPLOAD_DIR) else []
        prev = max(cands, key=os.path.getsize) if cands else None
    if not prev:
        return 0.0
    tp = max(0.0, start + min(1.0, (end - start) / 3))  # tempo no vídeo baixado
    remote = _gray_frames(lambda t, d: input_args(vin, t, d), tp, 2.0)
    tp_prev = tp + base  # o mesmo ponto na linha do tempo da prévia
    k = min(len(remote), 15)
    if k < 5:
        return 0.0
    remote = remote[:k]
    off = 0.0
    for win in (12.0, 60.0):  # procura perto; se não achar, procura mais longe
        lo = max(0.0, tp_prev - win)
        local = _gray_frames(lambda t, d: ["-ss", "%.3f" % t, "-t", "%.3f" % d, "-i", prev], lo, 2 * win + 2.0)
        if len(local) < k + 5:
            continue
        scores = []
        for i in range(len(local) - k + 1):
            tot = 0
            for j in range(0, k, 2):
                tot += sum(abs(x - y) for x, y in zip(remote[j], local[i + j]))
            scores.append((tot, i))
        scores.sort()
        best, bi = scores[0]
        median = scores[len(scores) // 2][0] or 1
        if best < (0.6 if win < 30 else 0.35) * median:  # casamento confiável
            coarse = lo + bi / 10.0
            # refina quadro a quadro (30 por segundo) em volta do ponto achado
            r30 = _gray_frames(lambda t, d: input_args(vin, t, d), tp, 1.0, fps=30)[:24]
            lo2 = max(0.0, coarse - 0.4)
            l30 = _gray_frames(lambda t, d: ["-ss", "%.3f" % t, "-t", "%.3f" % d, "-i", prev], lo2, 1.8, fps=30)
            if len(r30) >= 12 and len(l30) >= len(r30) + 6:
                sc2 = sorted((sum(sum(abs(x - y) for x, y in zip(r30[j], l30[i + j])) for j in range(0, len(r30), 3)), i)
                             for i in range(len(l30) - len(r30) + 1))
                coarse = lo2 + sc2[0][1] / 30.0
            off = round(tp_prev - coarse, 3)
            if abs(off) < 0.04:
                off = 0.0
            break
    print("link %s: deslocamento medido %.2f s" % (rid, off), flush=True)
    return off


def safe_name(name):
    name = re.sub(r'[\\/:*?"<>|\x00-\x1f]', "_", name).strip().strip(".")
    return name or "corte"


def unique_path(folder, base):
    p = os.path.join(folder, base + ".mp4")
    i = 2
    while os.path.exists(p):
        p = os.path.join(folder, "%s (%d).mp4" % (base, i))
        i += 1
    return p


# ---------------------------------------------------------------- fila de exportação
class Exporter:
    def __init__(self):
        self.lock = threading.Lock()
        self.jobs = []  # dicts com status
        self.queue = []
        self.proc = None
        self.cancel = False
        self.thread = None

    def add(self, items, out_dir):
        os.makedirs(out_dir, exist_ok=True)
        ids = []
        with self.lock:
            self.cancel = False
            for it in items:
                jid = secrets.token_hex(6)
                job = {"id": jid, "card": it.get("card"), "status": "na fila", "progress": 0.0,
                       "out": None, "error": None, "size": None, "dims": None}
                self.jobs.append(job)
                self.queue.append((job, it, out_dir))
                ids.append(jid)
            if not self.thread or not self.thread.is_alive():
                self.thread = threading.Thread(target=self.run, daemon=True)
                self.thread.start()
        return ids

    def stop(self):
        with self.lock:
            self.cancel = True
            for job, _, _ in self.queue:
                job["status"] = "cancelado"
            self.queue = []
            if self.proc and self.proc.poll() is None:
                self.proc.terminate()

    def run(self):
        while True:
            with self.lock:
                if not self.queue:
                    return
                job, it, out_dir = self.queue.pop(0)
            self.do(job, it, out_dir)

    def do(self, job, it, out_dir):
        job["status"] = "exportando"
        rid = it.get("remote")
        temp_files = []
        path = MEDIA.get(it.get("media"))
        if not rid and not path:
            job["status"], job["error"] = "erro", ("Esta aba é de uma versão antiga do Cortador. "
                                                   "Feche esta aba e use a aba atual (ou recarregue a página).")
            return
        if not rid and not os.path.exists(path):
            job["status"], job["error"] = "erro", "O vídeo original não está mais em: " + path
            return
        segs = it.get("segments") or [[it["start"], it["end"]]]
        segs = [(float(a), float(b)) for a, b in segs if float(b) - float(a) > 0.05]
        if not segs:
            job["status"], job["error"] = "erro", "Trecho vazio."
            return
        try:
            out_path = unique_path(out_dir, safe_name(it.get("name") or "corte")[:150])
            tmp_path = out_path[:-4] + ".parcial.mp4"
            n = len(segs)
            parts, total_dur = [], 0.0
            dj = None
            for i, (s0, e0) in enumerate(segs):
                part = tmp_path if n == 1 else os.path.join(UPLOAD_DIR, "parte_%s_%d.mp4" % (job["id"], i))
                if n > 1:
                    os.makedirs(UPLOAD_DIR, exist_ok=True)
                    temp_files.append(part)
                if rid and dj is None:
                    if rid not in REMOTE:
                        raise RuntimeError("Link não encontrado. Cole o link de novo.")
                    job["status"] = "baixando o trecho"
                    dj = ytdlp_json(REMOTE[rid]["url"], BEST_FMT)
                spec, info = self._prepare(job, it, rid, path, dj, s0, e0, i, temp_files)
                job["status"] = "exportando"
                ok, dur, size = self._render(job, spec, info, part, i, n)
                if not ok:
                    for p in (tmp_path,):
                        if os.path.exists(p):
                            os.remove(p)
                    return
                parts.append(part)
                total_dur += dur
                job["dims"] = "%dx%d" % size
            if n > 1:  # emenda os trechos sem recomprimir
                lst = os.path.join(UPLOAD_DIR, "lista_%s.txt" % job["id"])
                temp_files.append(lst)
                with open(lst, "w") as f:
                    for p in parts:
                        f.write("file '%s'\n" % p.replace("'", "'\\''"))
                r = subprocess.run([FFMPEG, "-hide_banner", "-nostdin", "-y", "-f", "concat", "-safe", "0", "-i", lst,
                                    "-c", "copy", "-movflags", "+faststart", tmp_path], capture_output=True, text=True)
                if r.returncode != 0:
                    raise RuntimeError("Não consegui juntar os trechos: " + r.stderr[-300:])
            os.replace(tmp_path, out_path)
            job.update(out=out_path, size=os.path.getsize(out_path))
            try:
                add_history(it, out_path, job, total_dur, rid, path)
            except Exception as e:  # noqa: BLE001
                print("aviso: não salvei no histórico:", repr(e), flush=True)
            job.update(status="pronto", progress=1.0)
        except Exception as e:  # noqa: BLE001
            job["status"], job["error"] = "erro", str(e)
            if os.path.exists(locals().get("tmp_path", "") or ""):
                os.remove(tmp_path)
        finally:
            for p in temp_files:
                try:
                    os.remove(p)
                except OSError:
                    pass

    def _prepare(self, job, it, rid, path, dj, s0, e0, i, temp_files):
        """Monta a receita de um trecho: arquivo local, ou link (pedaços baixados ou leitura direta)."""
        if not rid:
            return dict(it, path=path, start=s0, end=e0), probe(path)
        vin, ain, info = remote_info(dj)
        if "m3u8" in vin["protocol"] and not ain:
            try:  # baixa só os pedaços do trecho e corta localmente (exato)
                os.makedirs(UPLOAD_DIR, exist_ok=True)
                piece = os.path.join(UPLOAD_DIR, "trecho_%s_%d.ts" % (job["id"], i))
                temp_files.append(piece)
                base = fetch_hls_section(vin, s0, e0, piece)
                pinfo = probe(piece)
                st_ts = subprocess.run([FFPROBE, "-v", "error", "-show_entries", "format=start_time",
                                        "-of", "csv=p=0", piece], capture_output=True, text=True).stdout.strip()
                try:  # o pedaço guarda o tempo original do vídeo: é dele que sai o "zero" local
                    base = float(st_ts)
                except ValueError:
                    pass
                lin = {"url": piece, "headers": {}, "protocol": "file", "trim_local": True}
                off = link_offset(rid, lin, "", s0 - base, e0 - base, base)
                return (dict(it, path=piece, start=s0 - base + off, end=e0 - base + off, trim_local=True),
                        dict(pinfo, duration=0))
            except Exception as e:  # noqa: BLE001
                print("aviso: corte por pedaços falhou, usando leitura direta:", repr(e), flush=True)
        try:
            off = link_offset(rid, vin, "", s0, e0)
        except Exception as e:  # noqa: BLE001
            print("aviso: não medi o deslocamento:", repr(e), flush=True)
            off = 0.0
        return dict(it, inputs=(vin, ain), start=s0 + off, end=e0 + off), dict(info, duration=0)

    def _render(self, job, spec, info, out, i, n):
        cmd, dur, size = build_cmd(spec, info, out)
        self.proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, bufsize=1)
        err_tail = []

        def read_err(p=self.proc):
            for line in p.stderr:
                err_tail.append(line)
                del err_tail[:-30]
        te = threading.Thread(target=read_err, daemon=True)
        te.start()
        for line in self.proc.stdout:
            if line.startswith("out_time_us=") or line.startswith("out_time_ms="):
                try:
                    us = int(line.split("=", 1)[1])
                    job["progress"] = max(0.0, min(0.999, (i + min(1.0, us / 1e6 / dur)) / n))
                except ValueError:
                    pass
        rc = self.proc.wait()
        te.join(timeout=2)
        if self.cancel:
            job["status"] = "cancelado"
        elif rc != 0:
            job["status"] = "erro"
            job["error"] = "".join(err_tail)[-600:] or "ffmpeg falhou (código %d)" % rc
        if self.cancel or rc != 0:
            if os.path.exists(out):
                os.remove(out)
            return False, dur, size
        return True, dur, size


EXPORTER = Exporter()


# ---------------------------------------------------------------- histórico de exportações
HIST_LOCK = threading.Lock()


def load_history():
    try:
        with open(HISTORY_FILE) as f:
            return json.load(f)
    except Exception:  # noqa: BLE001
        return []


HISTORY = load_history()


def save_history():
    with HIST_LOCK:
        data = json.dumps(HISTORY, ensure_ascii=False)
    tmp = HISTORY_FILE + ".tmp"
    with open(tmp, "w") as f:
        f.write(data)
    os.replace(tmp, HISTORY_FILE)


def add_history(it, out_path, job, out_dur, rid, path):
    """Guarda só as configurações e uma miniatura pequena (uns 10 KB), nunca o vídeo."""
    hid = secrets.token_hex(6)
    os.makedirs(THUMBS_DIR, exist_ok=True)
    thumb = os.path.join(THUMBS_DIR, hid + ".jpg")
    subprocess.run([FFMPEG, "-hide_banner", "-loglevel", "error", "-y", "-ss", "%.2f" % (out_dur * 0.3),
                    "-i", out_path, "-frames:v", "1", "-vf", "scale=240:240:force_original_aspect_ratio=decrease",
                    "-q:v", "5", thumb], timeout=30)
    src = {"kind": "link", "url": REMOTE[rid]["url"], "title": REMOTE[rid]["title"]} if rid else \
          {"kind": "file", "path": path, "title": (it.get("ui") or {}).get("sourceName") or os.path.basename(path)}
    rec = {"id": hid, "date": time.strftime("%Y-%m-%d %H:%M"), "out": out_path,
           "name": os.path.splitext(os.path.basename(out_path))[0], "dims": job.get("dims"),
           "size": job.get("size"), "duration": round(out_dur, 2), "source": src,
           "settings": {k: it.get(k) for k in ("start", "end", "segments", "format", "speed", "audio", "crop", "ui")},
           "thumb": os.path.exists(thumb)}
    with HIST_LOCK:
        HISTORY.insert(0, rec)
    save_history()


def open_history(hid):
    rec = next((h for h in HISTORY if h["id"] == hid), None)
    if not rec:
        raise RuntimeError("Item não está mais no histórico.")
    src = rec["source"]
    out = {"history": rec}
    if src["kind"] == "file":
        if not os.path.isfile(src["path"]):
            raise RuntimeError("O vídeo original não está mais em: " + src["path"])
        out.update(media=register(src["path"]), info=probe(src["path"]))
    else:
        rid = open_link(src["url"])
        out.update(remote=rid, meta=REMOTE[rid])
    return out


# ---------------------------------------------------------------- achar o caminho do arquivo arrastado
def nfc(x):
    return unicodedata.normalize("NFC", x)


def resolve_dropped(name, size, mtime_ms):
    """O navegador não informa o caminho do arquivo arrastado. Procura pelo nome + tamanho:
    primeiro nas pastas usadas por último, depois no Spotlight, depois varrendo a pasta pessoal.
    Compara nomes normalizados (o Mac grava acentos de um jeito, o navegador manda de outro)."""
    target = nfc(name)

    def ok(p):
        try:
            st = os.stat(p)
        except OSError:
            return False
        return st.st_size == size and os.path.isfile(p)

    def in_dir(d):
        try:
            for fn in os.listdir(d):
                if nfc(fn) == target and ok(os.path.join(d, fn)):
                    return os.path.join(d, fn)
        except OSError:
            pass
        return None

    def found(p):
        remember_dir(os.path.dirname(p))
        return p

    for d in STATE["recent_dirs"]:
        p = in_dir(d)
        if p:
            return found(p)
    try:
        out = subprocess.run(["mdfind", "-name", name] if IS_MAC else ["locate", "-b", "-l", "50", name],
                             capture_output=True, text=True, timeout=8)
        for p in out.stdout.splitlines():
            if nfc(os.path.basename(p)) == target and ok(p):
                return found(p)
    except Exception:  # noqa: BLE001
        pass

    home = os.path.expanduser("~")
    roots = [os.path.join(home, d) for d in
             ("Documents", "Desktop", "Downloads", "Movies", "takes", "Pictures")]
    cs = os.path.join(home, "Library", "CloudStorage")
    if os.path.isdir(cs):
        roots += [os.path.join(cs, d) for d in sorted(os.listdir(cs))]
    roots.append(home)  # o resto da pasta pessoal
    seen = set()
    deadline = time.time() + 25
    skip_ext = (".app", ".photoslibrary", ".fcpbundle", ".imovielibrary", ".tvlibrary", ".musiclibrary")
    for root in roots:
        for dirpath, dirnames, filenames in os.walk(root):
            if time.time() > deadline:
                return None
            if dirpath in seen:
                dirnames[:] = []
                continue
            seen.add(dirpath)
            dirnames[:] = [d for d in dirnames if not d.startswith(".") and not d.endswith(skip_ext)
                           and not (dirpath == home and d == "Library")]
            for fn in filenames:
                if nfc(fn) == target:
                    p = os.path.join(dirpath, fn)
                    if ok(p):
                        return found(p)
    return None


def make_proxy(mid):
    """Cópia leve (540p) só para pré-visualizar formatos que o navegador não abre
    (ex.: ProRes, alguns HEVC). A exportação sempre usa o arquivo original."""
    path = MEDIA.get(mid)
    if not path:
        raise RuntimeError("Arquivo não registrado.")
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    out = os.path.join(UPLOAD_DIR, "proxy_%s.mp4" % mid)
    if not os.path.exists(out):
        tmp = out + ".tmp.mp4"
        cmd = [FFMPEG, "-hide_banner", "-nostdin", "-y", "-i", path,
               "-vf", "scale='if(gt(iw,ih),-2,540)':'if(gt(iw,ih),540,-2)',format=yuv420p",
               "-c:v", "libx264", "-preset", "veryfast", "-crf", "30", "-g", "12",
               "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", tmp]
        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode != 0:
            raise RuntimeError("Não deu para gerar a prévia: " + r.stderr[-300:])
        os.replace(tmp, out)
    return register(out)


def osascript(script):
    if not IS_MAC:  # Linux (máquina 24h): janela do zenity, se existir; senão o caminho é colado na página
        if not shutil.which("zenity"):
            raise RuntimeError("Neste computador, cole o caminho completo no campo da pasta.")
        if "choose folder" in script:
            args = ["zenity", "--file-selection", "--directory", "--title=Pasta onde salvar os cortes"]
        else:
            args = ["zenity", "--file-selection", "--multiple", "--separator=\n", "--title=Escolha os takes"]
        out = subprocess.run(args, capture_output=True, text=True)
        return out.stdout.strip() if out.returncode == 0 else None
    out = subprocess.run(["osascript", "-e", script], capture_output=True, text=True)
    if out.returncode != 0:
        return None  # cancelado
    return out.stdout.strip()


# ---------------------------------------------------------------- HTTP
class Handler(BaseHTTPRequestHandler):
    server_version = "CortadorTakes/1.0"

    def log_message(self, fmt, *args):  # silencioso
        pass

    def _host_ok(self):
        host = (self.headers.get("Host") or "").split(":")[0]
        return host in ("127.0.0.1", "localhost")

    def _auth(self, q=None):
        if not self._host_ok():
            return False
        # Pedido feito pela própria página do Cortador (o navegador marca isso e nenhum outro
        # site consegue falsificar). Assim uma aba aberta antes de reiniciar continua valendo.
        if self.headers.get("Sec-Fetch-Site") == "same-origin":
            return True
        tok = self.headers.get("X-Token") or (q or {}).get("t", [""])[0]
        return secrets.compare_digest(tok, TOKEN)

    def _json(self, obj, code=200):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _body(self):
        n = int(self.headers.get("Content-Length") or 0)
        return json.loads(self.rfile.read(n) or b"{}")

    def do_GET(self):
        u = urllib.parse.urlparse(self.path)
        q = urllib.parse.parse_qs(u.query)
        if not self._host_ok():
            return self.send_error(403)
        if u.path in ("/", "/index.html"):
            with open(os.path.join(HERE, "index.html"), "rb") as f:
                html = f.read().replace(b"__TOKEN__", TOKEN.encode())
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(html)))
            self.end_headers()
            self.wfile.write(html)
            return
        if u.path == "/ping":
            return self._json({"ok": True, "app": "cortador-takes"})
        if not self._auth(q):
            return self.send_error(403)
        if u.path == "/media":
            return self.serve_media(q.get("id", [""])[0])
        if u.path == "/api/status":
            return self._json({"jobs": EXPORTER.jobs, "out_dir": STATE["out_dir"]})
        if u.path == "/api/session":
            return self._json({"cards": STATE["session"]})
        if u.path == "/api/history":
            return self._json({"items": HISTORY})
        if u.path == "/thumb":
            hid = re.sub(r"[^0-9a-f]", "", q.get("id", [""])[0])
            p = os.path.join(THUMBS_DIR, hid + ".jpg")
            if not hid or not os.path.isfile(p):
                return self.send_error(404)
            with open(p, "rb") as f:
                b = f.read()
            self.send_response(200)
            self.send_header("Content-Type", "image/jpeg")
            self.send_header("Content-Length", str(len(b)))
            self.send_header("Cache-Control", "max-age=86400")
            self.end_headers()
            self.wfile.write(b)
            return
        if u.path == "/api/config":
            return self._json({"out_dir": STATE["out_dir"], "ffmpeg": bool(FFMPEG and FFPROBE)})
        self.send_error(404)

    def do_POST(self):
        u = urllib.parse.urlparse(self.path)
        q = urllib.parse.parse_qs(u.query)
        if not self._auth(q):
            return self.send_error(403)
        try:
            if u.path == "/api/upload":
                return self.receive_upload(q)
            data = self._body()
            if u.path == "/api/resolve":
                p = resolve_dropped(data["name"], int(data["size"]), data.get("lastModified"))
                if not p:
                    return self._json({"found": False})
                return self._json({"found": True, "media": register(p), "info": probe(p),
                                   "path": p})
            if u.path == "/api/pick-files":
                r = osascript('activate\nset fs to choose file with prompt "Escolha os takes" '
                              'with multiple selections allowed\n'
                              'set out to ""\nrepeat with f in fs\n'
                              'set out to out & POSIX path of f & linefeed\nend repeat\nreturn out')
                files = []
                for p in (r or "").splitlines():
                    if p and os.path.splitext(p)[1].lower() in VIDEO_EXT:
                        try:
                            files.append({"media": register(p), "info": probe(p),
                                          "name": os.path.basename(p), "path": p})
                        except Exception as e:  # noqa: BLE001
                            files.append({"name": os.path.basename(p), "error": str(e)})
                return self._json({"files": files})
            if u.path == "/api/pick-folder":
                r = osascript('activate\nreturn POSIX path of (choose folder with prompt '
                              '"Pasta onde salvar os cortes")')
                if r:
                    STATE["out_dir"] = r.rstrip("/") or r
                    save_state()
                return self._json({"out_dir": STATE["out_dir"]})
            if u.path == "/api/set-folder":
                p = os.path.expanduser((data.get("path") or "").strip().strip("'\""))
                if not p or not os.path.isabs(p):
                    return self._json({"error": "Cole o caminho completo da pasta (ex.: ~/Documents/Takes)."}, 400)
                if os.path.exists(p) and not os.path.isdir(p):
                    return self._json({"error": "Esse caminho é um arquivo, não uma pasta."}, 400)
                os.makedirs(p, exist_ok=True)
                STATE["out_dir"] = os.path.normpath(p)
                save_state()
                return self._json({"out_dir": STATE["out_dir"]})
            if u.path == "/api/url":
                url = (data.get("url") or "").strip()
                if not re.match(r"^https?://", url):
                    return self._json({"error": "Cole um link que comece com http:// ou https://"}, 400)
                rid = open_link(url)
                return self._json(dict(REMOTE[rid], remote=rid))
            if u.path == "/api/url-status":
                rid = data.get("id")
                if rid not in REMOTE_RT:
                    if rid in REMOTE:  # Cortador reiniciou: refaz a prévia
                        REMOTE_RT[rid] = {"status": "preparando", "progress": 0.0, "media": None, "error": None}
                        threading.Thread(target=make_remote_preview, args=(rid,), daemon=True).start()
                    else:
                        return self._json({"status": "erro", "error": "Link desconhecido."})
                return self._json(REMOTE_RT[rid])
            if u.path == "/api/history/open":
                return self._json(open_history(data.get("id")))
            if u.path == "/api/history/delete":
                hid = data.get("id")
                with HIST_LOCK:
                    HISTORY[:] = [h for h in HISTORY if h["id"] != hid]
                save_history()
                try:
                    os.remove(os.path.join(THUMBS_DIR, re.sub(r"[^0-9a-f]", "", hid or "") + ".jpg"))
                except OSError:
                    pass
                return self._json({"ok": True})
            if u.path == "/api/session":
                cards = data.get("cards")
                if isinstance(cards, list):
                    STATE["session"] = cards[:200]
                    save_state()
                return self._json({"ok": True})
            if u.path == "/api/check-media":
                ids = data.get("ids") or []
                return self._json({"missing": [i for i in ids if not (MEDIA.get(i) and os.path.isfile(MEDIA[i]))]})
            if u.path == "/api/can-upload":
                free = shutil.disk_usage(tempfile.gettempdir()).free
                need = int(data.get("size") or 0) + 500 * 1024 * 1024
                return self._json({"ok": need < free, "free": free})
            if u.path == "/api/export":
                if not (FFMPEG and FFPROBE):
                    return self._json({"error": "ffmpeg não encontrado"}, 500)
                out_dir = STATE["out_dir"]
                ids = EXPORTER.add(data["items"], out_dir)
                return self._json({"ok": True, "jobs": ids})
            if u.path == "/api/proxy":
                return self._json({"media": make_proxy(data["media"])})
            if u.path == "/api/cancel":
                EXPORTER.stop()
                return self._json({"ok": True})
            if u.path == "/api/reveal":
                p = data.get("path") or STATE["out_dir"]
                opener = "open" if IS_MAC else "xdg-open"
                if os.path.isfile(p):
                    subprocess.run([opener, "-R", p] if IS_MAC else [opener, os.path.dirname(p)])
                else:
                    os.makedirs(p, exist_ok=True)
                    subprocess.run([opener, p])
                return self._json({"ok": True})
        except Exception as e:  # noqa: BLE001
            return self._json({"error": str(e)}, 500)
        self.send_error(404)

    def receive_upload(self, q):
        """Último recurso, quando não dá para achar o arquivo arrastado no disco."""
        name = os.path.basename(q.get("name", ["video.mp4"])[0]) or "video.mp4"
        n = int(self.headers.get("Content-Length") or 0)
        free = shutil.disk_usage(UPLOAD_DIR if os.path.isdir(UPLOAD_DIR) else tempfile.gettempdir()).free
        if n + 500 * 1024 * 1024 > free:
            return self._json({"error": "Sem espaço em disco para copiar o arquivo."}, 507)
        os.makedirs(UPLOAD_DIR, exist_ok=True)
        dest = os.path.join(UPLOAD_DIR, secrets.token_hex(4) + "_" + safe_name(name))
        with open(dest, "wb") as f:
            left = n
            while left > 0:
                chunk = self.rfile.read(min(1 << 20, left))
                if not chunk:
                    break
                f.write(chunk)
                left -= len(chunk)
        return self._json({"media": register(dest), "info": probe(dest)})

    def serve_media(self, mid):
        path = MEDIA.get(mid)
        if not path or not os.path.isfile(path):
            return self.send_error(404)
        size = os.path.getsize(path)
        ext = os.path.splitext(path)[1].lower()
        ctype = {".mov": "video/quicktime", ".webm": "video/webm", ".mkv": "video/x-matroska"}.get(ext, "video/mp4")
        rng = self.headers.get("Range")
        start, end = 0, size - 1
        if rng:
            m = re.match(r"bytes=(\d*)-(\d*)", rng)
            if m:
                if m.group(1):
                    start = int(m.group(1))
                    if m.group(2):
                        end = min(int(m.group(2)), size - 1)
                elif m.group(2):
                    start = max(0, size - int(m.group(2)))
            self.send_response(206)
            self.send_header("Content-Range", "bytes %d-%d/%d" % (start, end, size))
        else:
            self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(end - start + 1))
        self.end_headers()
        try:
            with open(path, "rb") as f:
                f.seek(start)
                left = end - start + 1
                while left > 0:
                    chunk = f.read(min(1 << 20, left))
                    if not chunk:
                        break
                    self.wfile.write(chunk)
                    left -= len(chunk)
        except (BrokenPipeError, ConnectionResetError):
            pass


def already_running():
    try:
        with urllib.request.urlopen("http://%s:%d/ping" % (HOST, PORT), timeout=1) as r:
            return json.loads(r.read()).get("app") == "cortador-takes"
    except Exception:  # noqa: BLE001
        return False


def cleanup_uploads(max_age_days=2):
    """Apaga só cópias temporárias antigas, para uma aba aberta não perder os arquivos ao reiniciar."""
    if not os.path.isdir(UPLOAD_DIR):
        return
    limit = time.time() - max_age_days * 86400
    for fn in os.listdir(UPLOAD_DIR):
        p = os.path.join(UPLOAD_DIR, fn)
        try:
            if os.path.getmtime(p) < limit:
                os.remove(p)
        except OSError:
            pass


def main():
    url = "http://%s:%d/" % (HOST, PORT)
    if already_running():
        print("O Cortador já está aberto. Abrindo o navegador em", url)
        webbrowser.open(url)
        return
    if not (FFMPEG and FFPROBE):
        print("ATENÇÃO: ffmpeg/ffprobe não encontrados. Instale o ffmpeg para exportar.")
    cleanup_uploads()
    STATE["media"] = {k: v for k, v in MEDIA.items() if os.path.isfile(v)}
    MEDIA.clear(); MEDIA.update(STATE["media"]); STATE["media"] = MEDIA
    save_state()
    srv = ThreadingHTTPServer((HOST, PORT), Handler)
    srv.daemon_threads = True

    def bye(*_):
        EXPORTER.stop()
        os._exit(0)
    signal.signal(signal.SIGINT, bye)
    signal.signal(signal.SIGTERM, bye)
    print("Cortador de Takes rodando em", url)
    print("Só este computador acessa (127.0.0.1). Para fechar, feche esta janela ou aperte Ctrl+C.")
    if "--no-browser" not in sys.argv:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
    try:
        srv.serve_forever()
    finally:
        bye()


if __name__ == "__main__":
    main()
