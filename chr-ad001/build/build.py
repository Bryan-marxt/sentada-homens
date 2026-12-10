#!/usr/bin/env python3
"""CHR AD001 prévia: build.py H1|H2|H3 out.mp4 [--placeholder]"""
import json, os, re, subprocess, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # .../chr
os.chdir(R)
W, H, FPS = 720, 1280, 30
TOP_H, BOT_H = 800, 480
CAP_Y = 830
FB = '/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
WORDS = json.load(open('build/words.json'))['words']
SEGS = json.load(open('aud/segs.json'))
B, C = 'bank', 'cand'
def run(c):
    r = subprocess.run(c, shell=True, capture_output=True, text=True)
    if r.returncode: print(c[:400], '\n', r.stderr[-1500:]); sys.exit(1)
def dur(f): return float(subprocess.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"', shell=True))
def norm(w): return re.sub(r'[^a-z0-9$%]', '', w.lower())
def at(seg, phrase, nth=1):
    ws = WORDS[seg]; p = [norm(x) for x in phrase.split()]; k = 0
    for i in range(len(ws) - len(p) + 1):
        if [norm(w[2]) for w in ws[i:i + len(p)]] == p:
            k += 1
            if k == nth: return ws[i][0]
    raise SystemExit(f'phrase not found: {seg} {phrase}')

# ---------------- plano (seg, frase, src, ss, crop) ----------------
HOOK = {
 'H1': [('How much is', f'{B}/TK012.mp4', 2.0, None), ('Because there are', f'{B}/TK001.mp4', 0.3, None),
        ('using their own', f'{B}/TK007.mp4', 1.0, None), ('while you work', f'{B}/TK012.mp4', 8.0, None),
        ('If you skip', f'{B}/TK015.mp4', 12.0, '720:560:0:720'), ('hard labor job', f'{B}/TK016.mp4', 2.0, None),
        ('instead of a', f'{B}/TK006.mp4', 6.0, None), ('Let me show', f'{B}/TK014.mp4', 2.0, '720:600:0:200'),
        ('before your body', f'{B}/TK015.mp4', 30.0, '720:560:0:720')],
 'H2': [('There are people', f'{B}/TK003.mp4', 1.0, None), ("while you're still", f'{C}/faxina.mp4', 11.5, None),
        ('If you skip', f'{C}/faxina2.mp4', 10.0, None), ('on your knees', f'{C}/faxina.mp4', 14.5, None),
        ('If you stay,', f'{B}/TK008.mp4', 0.3, None)],
 'H3': [('At 52,', f'{B}/TK016.mp4', 2.0, None), ('There are people', f'{B}/TK005.mp4', 1.5, None),
        ('using nothing but', f'{B}/TK007.mp4', 4.0, None)],
}
# body inserts, full screen: (frase, dur, src, ss, crop)
BODY = [
 ('Google and Tesla have', 2.3, f'{B}/TK002.mp4', 12.2, None),
 ('each task pays', 2.4, f'{B}/TK006.mp4', 2.0, None),
 ("That's faster than", 1.6, f'{C}/cafe2.mp4', 5.3, '576:820:0:200'),
 ('Per hour, ten', 2.8, f'{B}/TK003.mp4', 3.0, None),
 ("they're making between", 3.0, f'{B}/TK004.mp4', 10.0, None),
 ('watching Instagram videos,', 2.0, f'{C}/insta.mp4', 4.0, None),
 ('OpenAI, Tesla and Google', 3.2, f'{C}/tesla.mp4', 25.0, '720:900:0:0'),
 ("they've hit a wall.", 1.8, f'{B}/TK010.mp4', 2.0, None),
 ("That's why they need", 2.6, f'{B}/TK014.mp4', 5.0, '400:600:160:200'),
 ("Here's how a task", 6.5, f'{C}/appia.mp4', 13.0, '576:600:0:60'),
 ('The money hits', 2.2, f'{B}/TK011.mp4', 5.0, None),
 ('James Cooper, an engineer', 3.0, f'{B}/TK010.mp4', 6.0, None),
 ('Marcus Williams quit', 3.0, f'{C}/doordash2.mp4', 5.0, '405:720:437:0'),
 ("This isn't internet", 2.0, f'{B}/TK001.mp4', 4.5, None),
 ('while you wait for the bus', 2.0, f'{C}/onibus.mp4', 5.0, '300:500:140:0'),
]
CARDS = [  # (seg, frase, dur, linhas)
 ('BODY', '47,000 open tasks,', 1.6, ['47,000', 'OPEN TASKS']),
 ('BODY', 'and they take 93%', 2.4, ['93%', 'GOES TO THEM']),
 ('BODY', 'Tesla pays $7 for', 3.6, ['$7', '→ YOU GET $0.50']),
 ('BODY', 'set up a toll', 2.4, ['THE', 'MIDDLEMAN']),
 ('BODY', 'the lower the pay', 2.4, ['PAY PER TASK', '↓']),
 ('CTA', '$5,000 out of', 2.6, ['$5,000', 'VIA VENMO']),
]

def fit(src, ss, d, crop, w, h, out):
    vf = (f'crop={crop},' if crop else '') + f'scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},setsar=1,fps={FPS},format=yuv420p'
    run(f'ffmpeg -v error -y -stream_loop -1 -ss {ss} -i "{src}" -t {d:.3f} -vf "{vf}" -an -c:v libx264 -crf 18 -preset veryfast "{out}"')

def card_png(lines, out):
    im = Image.new('RGBA', (W, 420), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    sizes = [118, 56]
    y = 60
    for i, t in enumerate(lines):
        f = ImageFont.truetype(FB, sizes[min(i, 1)]); d.text((W // 2, y), t, font=f, fill=(255, 226, 40, 255), anchor='mt', stroke_width=4, stroke_fill=(0, 0, 0, 255))
        y += sizes[min(i, 1)] + 30
    glow = im.copy().filter(ImageFilter.GaussianBlur(14))
    base = Image.new('RGBA', im.size, (0, 0, 0, 0)); base.alpha_composite(glow); base.alpha_composite(glow); base.alpha_composite(im)
    base.save(out)

def cta_png(out):
    im = Image.new('RGBA', (W, 300), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    f = ImageFont.truetype(FB, 50)
    d.rounded_rectangle((110, 10, 610, 104), 30, fill=(255, 214, 0, 255), outline=(0, 0, 0, 255), width=4)
    d.text((W // 2, 57), 'TAP LEARN MORE', font=f, fill=(0, 0, 0), anchor='mm')
    d.polygon([(W // 2 - 70, 170), (W // 2 + 70, 170), (W // 2, 290)], fill=(255, 214, 0, 255), outline=(0, 0, 0, 255))
    d.rectangle((W // 2 - 26, 112, W // 2 + 26, 172), fill=(255, 214, 0, 255))
    im.save(out)

def captions(words, out):
    def ts(t): return f'{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}'
    chunks, cur = [], []
    for w in words:
        cur.append(w); txt = ' '.join(x[2] for x in cur)
        if len(cur) >= 3 or w[2][-1:] in '.,?!:' or len(txt) > 15: chunks.append(cur); cur = []
    if cur: chunks.append(cur)
    ev = []
    for i, c in enumerate(chunks):
        a, b = c[0][0], c[-1][1]
        if i + 1 < len(chunks): b = max(min(chunks[i + 1][0][0], b + 0.4), a + 0.2)
        parts = []
        for x in c:
            t = x[2].upper().replace('—', '-')
            parts.append('{\\c&H28E2FF&}' + t + '{\\c&HFFFFFF&}' if re.search(r'[\d$%]', t) else t)
        ev.append(f'Dialogue: 0,{ts(a)},{ts(b)},Cap,,0,0,0,,' + ' '.join(parts))
    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Inter ExtraBold,58,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,0,0,0,0,100,100,1,0,1,5,2,5,30,30,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    open(out, 'w').write(head + '\n'.join(e.replace(',Cap,,0,0,0,,', ',Cap,,0,0,0,,{\\pos(%d,%d)}' % (W // 2, CAP_Y)) for e in ev) + '\n')

REUSE = {'BODY_06':'BODY_01','BODY_07':'BODY_02','BODY_08':'BODY_04','BODY_09':'BODY_03','BODY_10':'BODY_05',
         'BODY_11':'BODY_01','BODY_12':'BODY_02','BODY_13':'BODY_04','BODY_14':'BODY_05'}
def lipclip(name, ph):
    f = f'lip/{name}.mp4'
    if os.path.exists(f): return f
    if name in REUSE: return f'lip/{REUSE[name]}.mp4'
    return ph

def main(hook, out, placeholder=None):
    os.makedirs('build/tmp', exist_ok=True); T = 'build/tmp'
    order = [hook, 'BODY', 'CTA']
    # audio + offsets
    offs, t = {}, 0.0
    for s in order: offs[s] = t; t += dur(f'aud/{s}.mp3')
    total = t
    open(f'{T}/alist.txt', 'w').write(''.join(f"file '{R}/aud/{s}.mp3'\n" for s in order))
    run(f'ffmpeg -v error -y -f concat -safe 0 -i {T}/alist.txt -ar 48000 -ac 2 {T}/voice_{hook}.wav')
    # avatar base: lip clips trimmed to their segments, jump-cut zoom outside hook
    parts = []; k = 0
    for s in order:
        for n, a, b, d in [x for x in SEGS if x[0].split('_')[0] == s]:
            src = lipclip(n, placeholder)
            t0 = 0.0
            while t0 < d - 0.01:
                step = min(2.3, d - t0) if s != hook else d - t0
                if d - (t0 + step) < 0.6: step = d - t0
                z = 1.0 if (k % 2 == 0 or s == hook) else 1.14
                o = f'{T}/av_{k:03d}.mp4'
                vf = f'scale={int(W*z)}:{int(1309*z)},crop={W}:{H}:(iw-{W})/2:{int(20*z)},setsar=1,fps={FPS},format=yuv420p'
                run(f'ffmpeg -v error -y -stream_loop -1 -ss {t0 % max(dur(src)-0.2,0.5):.3f} -i "{src}" -t {step:.3f} -vf "{vf}" -an -c:v libx264 -crf 18 -preset veryfast {o}')
                parts.append(o); t0 += step; k += 1
    open(f'{T}/vlist.txt', 'w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
    run(f'ffmpeg -v error -y -f concat -safe 0 -i {T}/vlist.txt -c copy {T}/avatar.mp4')
    # hook bottom
    hb = HOOK[hook]; hd = dur(f'aud/{hook}.mp3'); hp = []
    for i, (ph, src, ss, crop) in enumerate(hb):
        a = at(hook, ph) if i else 0.0
        b = at(hook, hb[i + 1][0]) if i + 1 < len(hb) else hd
        o = f'{T}/hb_{i}.mp4'; fit(src, ss, b - a, crop, W, BOT_H, o); hp.append(o)
    open(f'{T}/hlist.txt', 'w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in hp))
    run(f'ffmpeg -v error -y -f concat -safe 0 -i {T}/hlist.txt -c copy {T}/hookbot.mp4')
    # body inserts
    ins = []
    for i, (ph, d, src, ss, crop) in enumerate(BODY):
        a = offs['BODY'] + at('BODY', ph) - 0.05; o = f'{T}/bi_{i}.mp4'; fit(src, ss, d, crop, W, H, o); ins.append((a, a + d, o))
    cards = []
    for i, (s, ph, d, lines) in enumerate(CARDS):
        a = offs[s] + at(s, ph) - 0.05; o = f'{T}/card_{i}.png'; card_png(lines, o); cards.append((a, a + d, o))
    cta_png(f'{T}/cta.png')
    cta_a, cta_b = offs['CTA'], offs['CTA'] + at('CTA', 'and watch it.') + 0.6
    cta_c = offs['CTA'] + at('CTA', 'Tap the button', 2)
    # captions over whole timeline
    allw = []
    for s in order: allw += [(a + offs[s], b + offs[s], w) for a, b, w in WORDS[s]]
    captions(allw, f'{T}/cap.ass')
    # filter graph
    inp = [f'-i {T}/avatar.mp4', f'-i {T}/hookbot.mp4', f'-i {T}/voice_{hook}.wav', f'-loop 1 -i {T}/cta.png']
    fc = [f'[0:v]split[a1][a2]', f'[a1]trim=0:{hd:.3f},setpts=PTS-STARTPTS,crop={W}:{TOP_H}:0:40[top]',
          f'[top][1:v]vstack,setsar=1[hk]', f"[a2][hk]overlay=0:0:eof_action=pass:enable='lte(t,{hd:.3f})'[v0]"]
    last = 'v0'; n = 4
    for i, (a, b, f) in enumerate(ins):
        inp.append(f'-i {f}'); fc.append(f'[{n}:v]setpts=PTS-STARTPTS+{a:.3f}/TB[i{i}]')
        fc.append(f"[{last}][i{i}]overlay=0:0:eof_action=pass:enable='between(t,{a:.3f},{b:.3f})'[w{i}]"); last = f'w{i}'; n += 1
    for i, (a, b, f) in enumerate(cards):
        inp.append(f'-loop 1 -i {f}')
        fc.append(f"[{last}][{n}:v]overlay=0:470:enable='between(t,{a:.3f},{b:.3f})'[c{i}]"); last = f'c{i}'; n += 1
    for j, (a, b) in enumerate([(cta_a, cta_b), (cta_c, total)]):
        fc.append(f"[{last}][3:v]overlay=0:930:enable='between(t,{a:.3f},{b:.3f})'[t{j}]"); last = f't{j}'
    fc.append(f"[{last}]drawtext=fontfile={FB}:text='AI-generated content':fontsize=18:fontcolor=white@0.7:x=w-tw-14:y=14,ass={T}/cap.ass[vout]")
    open(f'{T}/fc.txt', 'w').write(';\n'.join(fc))
    run(f'ffmpeg -v error -y {" ".join(inp)} -filter_complex_script {T}/fc.txt -map "[vout]" -map 2:a -t {total:.3f} '
        f'-c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -r {FPS} -c:a aac -b:a 192k -movflags +faststart "{out}"')
    print('ok', out, round(dur(out), 2))

if __name__ == '__main__':
    ph = sys.argv[3] if len(sys.argv) > 3 else None
    main(sys.argv[1], sys.argv[2], ph)
