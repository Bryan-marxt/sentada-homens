#!/usr/bin/env python3
"""AD001 H1 build: doctor base + split-screen hook + square b-roll inserts + fixed captions.
usage: build.py <doctor_base.mp4> <out.mp4>
doctor_base: 720x1280 video of the doctor covering the whole H1 timeline (audio ignored).
"""
import json, subprocess, sys, os
S = os.path.dirname(os.path.abspath(__file__))
os.chdir(S)
W, H, FPS = 720, 1280, 30
SHIFT = 32.1 - 13.15          # body orig time -> H1 time
HOOK_END = 13.15
SQ, SQX, SQY = 340, (720 - 340) // 2, 610   # square insert: size and position (doctor chest)
CAP_Y = 1040                                # caption baseline (fixed for whole video)

def run(cmd):
    r = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    if r.returncode: print(cmd, '\n', r.stderr[-2500:]); sys.exit(1)

def dur(f):
    return float(subprocess.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"', shell=True))

# ---------- inserts: (name, src, src_start, crop "w:h:x:y" in source px or None=center square, extra vf)
# times are ORIGINAL audio times (body), converted with SHIFT
B, T, TK = 'bank', 'takes', 'takes/cut'
INS = [
    # t0,   t1,    name,        src,                               ss,   crop,                 extra
    (32.40, 34.40, 'fibras',   f'{B}/TK086.mp4',                   2.0,  '600:600:180:60',     ''),
    (34.40, 38.20, 'trato',    f'{B}/TK085.mp4',                   0.0,  '760:760:120:120',    ''),
    (38.25, 41.45, 'canudo',   f'{B}/TK084.mp4',                   6.0,  '560:560:300:24',     ''),
    (41.50, 46.90, 'celula',   f'{B}/TK096.mp4',                   0.0,  '760:760:160:24',     ''),
    (49.10, 53.00, 'arterias', f'{T}/7612442046032334093.mp4',     1.3,  '440:440:12:120',     ''),
    (53.10, 54.80, 'maosfrias',f'{T}/7535582189942066437.mp4',    58.6,  '900:900:90:200',     ''),
    (58.80, 62.10, 'cerebro_s',f'{T}/7612442046032334093.mp4',     6.2,  '440:440:12:100',     ''),
    (63.60, 67.60, 'resson',   f'{B}/TK082.mp4',                   2.0,  '1080:1080:0:500',    ''),
    (67.70, 70.70, 'medico',   f'{B}/TK089.mp4',                   3.0,  '900:900:90:420',     ''),
    (77.00, 81.40, 'pet',      f'{B}/TK098.mp4',                   0.0,  '820:820:22:130',     ''),
    (85.00, 88.10, 'parasita', f'{B}/TK107.mp4',                   0.0,  '440:440:12:150',     ''),
    (90.60, 94.80, 'nomes',    f'{B}/TK125.mp4',                   0.0,  '1000:1000:40:620',   ''),
    (94.90, 98.50, 'vazio',    f'{B}/TK120.mp4',                   0.0,  '600:600:60:120',     ''),
    (100.8, 103.7, 'lucidez',  f'{B}/TK029.mp4',                   0.0,  '660:660:30:520',     ''),
    (107.7, 111.7, 'nevoa',    f'{T}/6842379836212759813.mp4',     3.0,  '640:640:40:150',     ''),
    (119.0, 121.3, 'prevagen', f'{B}/TK127.mp4',                   0.0,  '640:640:40:330',     ''),
    (121.3, 124.0, 'aricept',  f'{B}/TK126.mp4',                   1.0,  '640:640:40:330',     ''),
    (124.1, 127.1, 'namenda',  f'{B}/TK128.mp4',                   0.5,  '640:640:40:330',     ''),
    (130.8, 135.0, 'filme',    f'{B}/TK093.mp4',                   2.0,  '600:600:120:4',      ''),
    (136.9, 139.5, 'celula2',  f'{B}/TK096.mp4',                   2.0,  '600:600:300:100',    ''),
    (139.6, 144.9, 'nariz',    f'{B}/TK091.mp4',                   2.0,  '600:600:60:4',       ''),
    (145.0, 150.3, 'ai_nariz', 'ai/AD001_ai_nariz_cerebro.mp4',    0.0,  None,                 ''),
    (150.4, 156.2, 'pote',     f'{B}/TK108.mp4',                   0.0,  '1000:1000:40:300',   'boxblur=10:2'),
    (156.3, 158.2, 'vapor',    f'{B}/TK092.mp4',                   4.0,  '600:600:240:4',      ''),
    (161.3, 166.7, 'lab',      f'{B}/TK090.mp4',                   0.0,  '600:600:300:4',      ''),
    (172.2, 177.3, 'pct',      'gfx/pct.mp4',                      0.0,  None,                 ''),
    (177.4, 183.4, 'ai_limpa', 'ai/AD001_ai_cerebro_limpando.mp4', 0.0,  None,                 ''),
    (203.1, 208.4, 'danca',    f'{B}/TK111.mp4',                   0.5,  '640:640:40:260',     ''),
    (211.7, 214.1, 'abraco',   f'{B}/TK064.mp4',                   0.0,  '520:520:100:240',    ''),
    (214.2, 218.8, 'amigas',   f'{T}/7548872004271607058.mp4',     8.0,  '600:600:120:620',    ''),
]
# hook 1 (split screen, bottom half 720x640), H1 times
HOOK = [
    (0.00, 1.75, f'{TK}/nevoa_manha.mp4', 0.0),
    (1.75, 5.45, f'{TK}/palavra.mp4', 3.0),
    (5.45, 8.90, f'{TK}/cozinha.mp4', 1.2),
    (8.90, HOOK_END, f'{B}/TK121.mp4', 0.0),
]

def make_insert(t0, t1, name, src, ss, crop, extra):
    out = f'ins/{name}.mp4'
    d = t1 - t0
    if not os.path.exists(src):
        print('MISSING (fica o médico):', name, src); return None
    vf = []
    if crop: vf.append(f'crop={crop}')
    else: vf.append("crop='min(iw,ih)':'min(iw,ih)'")
    if extra: vf.append(extra)
    # slow push-in: scale up 8% across the slot, keep SQ
    vf.append(f"scale={SQ*2}:{SQ*2},zoompan=z='1+0.08*on/({int(d*FPS)})':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s={SQ}x{SQ}:fps={FPS}")
    run(f'ffmpeg -v error -y -stream_loop -1 -ss {ss} -i "{src}" -t {d:.3f} -vf "{",".join(vf)},setsar=1,format=yuv420p" -an -r {FPS} -c:v libx264 -crf 17 -preset veryfast {out}')
    return out

def make_hook_bottom():
    parts = []
    for i, (a, b, src, ss) in enumerate(HOOK):
        o = f'ins/hook_{i}.mp4'; d = b - a
        iw = int(subprocess.check_output(f'ffprobe -v error -select_streams v -show_entries stream=width -of csv=p=0 "{src}"', shell=True))
        vf = 'scale=720:640:force_original_aspect_ratio=increase,crop=720:640' if 'TK121' in src else 'scale=720:640'
        if 'TK121' in src: vf = 'crop=576:512:0:40,scale=720:640'
        run(f'ffmpeg -v error -y -stream_loop -1 -ss {ss} -i "{src}" -t {d:.3f} -vf "{vf},setsar=1,fps={FPS},format=yuv420p" -an -c:v libx264 -crf 17 -preset veryfast {o}')
        parts.append(o)
    open('ins/hook_list.txt', 'w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
    run('ffmpeg -v error -y -f concat -safe 0 -i ins/hook_list.txt -c copy ins/hook_bottom.mp4')

def make_pct():
    os.makedirs('gfx', exist_ok=True)
    from PIL import Image, ImageDraw, ImageFont
    im = Image.new('RGB', (SQ * 2, SQ * 2), (255, 255, 255)); dr = ImageDraw.Draw(im)
    fb = ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Bold.otf', 170)
    fs = ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Bold.otf', 52)
    dr.text((SQ, SQ - 60), '+65.4%', font=fb, fill=(20, 150, 70), anchor='mm')
    dr.text((SQ, SQ + 90), 'memory test scores', font=fs, fill=(30, 30, 30), anchor='mm')
    dr.text((SQ, SQ + 160), 'in 2 weeks', font=fs, fill=(30, 30, 30), anchor='mm')
    im.save('gfx/pct.png')
    run(f'ffmpeg -v error -y -loop 1 -i gfx/pct.png -t 6 -r {FPS} -c:v libx264 -pix_fmt yuv420p gfx/pct.mp4')

def make_cta():
    from PIL import Image, ImageDraw, ImageFont
    im = Image.new('RGBA', (W, 260), (0, 0, 0, 0)); dr = ImageDraw.Draw(im)
    f = ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Bold.otf', 46)
    dr.rounded_rectangle((70, 10, 650, 100), 24, fill=(255, 214, 0, 255))
    dr.text((W // 2, 55), 'Watch the full presentation', font=f, fill=(0, 0, 0), anchor='mm')
    # arrow down
    dr.polygon([(W//2 - 55, 140), (W//2 + 55, 140), (W//2, 240)], fill=(255, 214, 0, 255))
    dr.rectangle((W//2 - 22, 100, W//2 + 22, 145), fill=(255, 214, 0, 255))
    im.save('gfx/cta.png')

def captions(words):
    """ASS captions: 1-3 words, break on punctuation, fixed position."""
    def ts(t):
        h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
        return f'{h}:{m:02d}:{s:05.2f}'
    chunks, cur = [], []
    for w0, w1, tx in words:
        cur.append((w0, w1, tx.strip()))
        txt = ' '.join(c[2] for c in cur)
        if len(cur) >= 3 or tx.strip()[-1:] in '.,?!:' or len(txt) > 16:
            chunks.append(cur); cur = []
    if cur: chunks.append(cur)
    lines = []
    for i, c in enumerate(chunks):
        a = c[0][0]; b = c[-1][1]
        if i + 1 < len(chunks): b = min(max(b, a + 0.25), chunks[i + 1][0][0])
        txt = ' '.join(x[2] for x in c).replace('—', '-')
        lines.append(f'Dialogue: 0,{ts(a)},{ts(b)},Cap,,0,0,0,,{txt}')
    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Inter,50,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,4,1,2,40,40,{H - CAP_Y},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    open('h1.ass', 'w').write(head + '\n'.join(lines) + '\n')

def main(base, out):
    os.makedirs('ins', exist_ok=True)
    make_pct(); make_cta(); make_hook_bottom()
    ins = []
    for t0, t1, name, src, ss, crop, extra in INS:
        f = make_insert(t0, t1, name, src, ss, crop, extra)
        if f: ins.append((t0 - SHIFT, t1 - SHIFT, f))
    # words -> H1 timeline
    words = json.load(open('vo/words.json'))
    hw = [(a, b, t) for a, b, t in words if b <= HOOK_END + 0.05] + \
         [(a - SHIFT, b - SHIFT, t) for a, b, t in words if a >= 32.1]
    captions(hw)
    total = dur('vo/h1.wav')
    # filter graph
    inputs = [f'-i "{base}"', '-i ins/hook_bottom.mp4', '-loop 1 -i gfx/cta.png', '-i vo/h1.wav']
    fc = [f'[0:v]fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1[doc]',
          # hook: doctor top half (head+chest) over bottom take
          f'[doc]split[d1][d2]',
          f'[d1]trim=0:{HOOK_END},setpts=PTS-STARTPTS,crop={W}:640:0:70[top]',
          f'[1:v]setpts=PTS-STARTPTS[bot]',
          f'[top][bot]vstack[hk]',
          f'[d2][hk]overlay=0:0:enable=\'lte(t,{HOOK_END})\'[v0]']
    last = 'v0'
    for i, (a, b, f) in enumerate(ins):
        inputs.append(f'-i {f}')
        k = 4 + i
        fc.append(f'[{k}:v]setpts=PTS-STARTPTS+{a:.3f}/TB[s{i}]')
        fc.append(f"[{last}][s{i}]overlay={SQX}:{SQY}:eof_action=pass:enable='between(t,{a:.3f},{b:.3f})'[v{i+1}]")
        last = f'v{i+1}'
    # CTA overlays (orig times 218.9-224.0 and 255.9-end)
    for j, (a, b) in enumerate([(218.9 - SHIFT, 224.0 - SHIFT), (255.9 - SHIFT, total)]):
        fc.append(f"[{last}][2:v]overlay=0:{SQY}:enable='between(t,{a:.3f},{b:.3f})'[c{j}]"); last = f'c{j}'
    fc.append(f"[{last}]ass=h1.ass[vout]")
    open('fc.txt', 'w').write(';\n'.join(fc))
    run(f'ffmpeg -v error -y {" ".join(inputs)} -filter_complex_script fc.txt -map "[vout]" -map 3:a -t {total:.3f} '
        f'-c:v libx264 -crf 19 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart "{out}"')
    print('ok', out, dur(out))

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
