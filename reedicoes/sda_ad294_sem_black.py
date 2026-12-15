#!/usr/bin/env python3
"""AD294 sem black: troca as cenas com muita pele por takes do banco SDA e recria as legendas."""
import subprocess, sys, os
D = '/tmp/claude-0/s/286329005344/scratchpad/ad294'
SRC = f'{D}/src/ad294.mp4'
OUT = sys.argv[1] if len(sys.argv) > 1 else f'{D}/SDA_AD294_PREVIA_V1.mp4'
END = float(sys.argv[2]) if len(sys.argv) > 2 else None   # corta para teste rápido

# (inicio, fim, take, offset no take)
TROCAS = [
    (0.000, 2.300, '108', 0.2),   # Vanessa no palco (no lugar do body de renda)
    (2.300, 4.100, '109', 0.3),   # plateia da palestra
    (4.100, 5.833, '109', 4.2),   # Vanessa no palco
    (6.567, 8.200, '348', 0.0),   # aula no tapete (no lugar do top de academia)
    (8.200, 9.133, '509', 2.0),   # ela sobe no colo dele, vestidos
    (9.733, 11.667, '324', 0.3),  # olhar de desejo
    (19.667, 21.733, '434', 1.0), # ela pula em cima dele na cama, de camiseta
    (21.833, 24.567, '435', 1.0), # ela por cima, de blusa, beijando
    (34.067, 36.400, '384', 2.0), # mulher confiante acenando
    (36.467, 37.733, '311', 2.5), # homem encantado por ela
    (44.633, 45.733, '515', 3.0), # vestido preto posando
    (48.633, 50.000, '482', 3.5), # casal de pijama, ele puxa ela
    (60.833, 63.033, '368', 1.0), # mulheres 40+ fazendo aula
    (75.467, 76.533, '467', 1.0), # instrutora ajudando na técnica
    (77.400, 78.333, '305', 1.5), # casal colado no escuro
    (84.433, 85.700, '108', 4.0), # Vanessa no palco (CTA)
    (92.633, 94.200, '509', 9.0), # casal no sofá, ela no colo
    (107.933, 109.133, '461', 0.5), # casal feliz na cozinha
    (116.633, 118.000, '472', 1.0), # mulher frustrada, ele dormindo
    (147.167, 148.267, '393', 1.5), # reação de choque
]

N = 'Inter-Bold'
F = {'b': '/usr/share/fonts/opentype/inter/Inter-Bold.otf',
     'l': '/usr/share/fonts/opentype/inter/Inter-Light.otf',
     'k': '/usr/share/fonts/opentype/inter/Inter-Black.otf',
     'si': '/usr/share/fonts/truetype/dejavu/DejaVuSerif-BoldItalic.ttf',
     'i': '/usr/share/fonts/truetype/liberation/LiberationSans-Italic.ttf'}
# legenda simples: (ini, fim, texto[, cor])   destaque: (ini, fim, ('H', linha_branca, LINHA_VERMELHA))
LEG = [
    (0.15, 1.70, ('T',)),
    (1.70, 2.30, 'de programa,', 'Y'), (2.30, 2.50, 'já foi no', 'Y'), (2.50, 3.10, 'Jô Soares,', 'Y'),
    (3.10, 3.70, 'no Ratinho…', 'Y'), (3.70, 4.10, 'e hoje vai', 'Y'), (4.10, 4.90, 'entregar os segredos', 'Y'),
    (4.90, 5.833, 'da antiga profissão.', 'Y'),
    (6.75, 8.20, ('H', 'as 3 posições', 'MAIS USADAS')),
    (8.20, 8.45, 'garotas'), (8.45, 9.133, ('H', 'garotas de', 'PROGRAMA')),
    (9.733, 9.85, 'deixam os homens'), (9.85, 11.05, 'completamente malucos'), (11.05, 11.667, 'por elas.'),
    (19.80, 20.72, ('H', 'a primeira', 'POSIÇÃO')), (20.72, 21.15, 'quebra isso de'), (21.15, 21.60, 'vez.'),
    (21.60, 22.35, 'Porque quando você'), (22.35, 22.95, 'está por cima,'), (22.95, 23.55, 'com controle,'),
    (23.55, 24.15, 'com o ritmo'), (24.15, 24.567, 'certo,'),
    (34.067, 34.60, 'essa outra aqui'), (34.60, 35.00, 'é pra você'), (35.00, 35.60, 'se sentir'),
    (35.60, 36.40, ('H', 'se sentir', 'PODEROSA')),
    (36.55, 37.20, 'esquecer qualquer'), (37.20, 37.733, 'outra mulher e'),
    (44.633, 44.75, 'uma forma diferente.'), (44.75, 45.00, 'Não como a'), (45.00, 45.733, 'mulher de sempre,'),
    (48.633, 48.95, ('H', 'a mulher que', 'SURPREENDE')), (48.95, 49.55, 'posição vira o'), (49.55, 50.00, 'jogo.'),
    (60.90, 61.15, 'nem 10%'), (61.15, 63.033, ('H', 'nem 10% das', 'MULHERES USAM')),
    (75.467, 75.97, 'E até tem'), (75.97, 76.533, 'uma técnica que'),
    (77.40, 77.50, 'faz você controlar'), (77.50, 77.90, 'quando ele vai'), (77.90, 78.333, 'chegar lá e'),
    (84.433, 84.55, 'esse problema.'), (84.55, 84.95, 'Então toca no'), (84.95, 85.70, 'botão aqui abaixo'),
    (92.633, 92.75, 'sua.'), (92.75, 93.35, 'Porque é movimento'), (93.35, 94.20, 'com intenção.'),
    (107.933, 108.05, 'você usa o'), (108.05, 108.65, 'prazer a seu'), (108.65, 109.133, 'favor.'),
    (116.633, 117.15, 'sequer um orgasmo'), (117.15, 117.55, 'de verdade na'), (117.55, 118.00, 'vida?'),
    (147.167, 148.267, 'As pessoas denunciam.'),
]

def esc(s):
    return s.replace('\\', '\\\\').replace(':', '\\:').replace("'", "’")

def dt(font, text, size, color, y, a, b, border=3, shadow=4, bc='black@0.85'):
    return (f"drawtext=expansion=none:fontfile={font}:text='{esc(text)}':fontsize={size}:fontcolor={color}"
            f":x=(w-text_w)/2:y={y}-text_h/2:borderw={border}:bordercolor={bc}"
            f":shadowx=0:shadowy={shadow}:shadowcolor=black@0.5:enable='gte(t,{a:.3f})*lt(t,{b:.3f})'")

def legendas():
    out = []
    for item in LEG:
        a, b, t = item[0], item[1], item[2]
        cor = item[3] if len(item) > 3 else 'W'
        if isinstance(t, tuple) and t[0] == 'T':
            out.append(dt(F['si'], 'ESSA', 96, '0x2F6BE0', 1020, a, b, border=4, bc='white@0.9'))
            out.append(dt(F['i'], 'é a', 70, 'white', 1030, a, b).replace('x=(w-text_w)/2', 'x=w*0.66'))
            out.append(dt(F['si'], 'Vanessa', 190, '0xE9D39A', 1185, a, b, border=4, bc='0x5a4520'))
        elif isinstance(t, tuple):
            _, l1, l2 = t
            size = min(140, int(960 / (0.74 * len(l2))))
            out.append(dt(F['l'], l1, 72, 'white', 1050, a, b, border=1, shadow=3))
            out.append(dt(F['k'], l2, size, '0xE5141B', 1050 + 40 + size * 0.45, a, b, border=2, shadow=6))
        else:
            c = '0xFFE600' if cor == 'Y' else 'white'
            out.append(dt(F['b'], t, 56, c, 1105, a, b, border=3, shadow=3))
    return out

def main():
    args = ['ffmpeg', '-y', '-v', 'error', '-i', SRC]
    chains, last = [], '[0:v]'
    for k, (a, b, tk, off) in enumerate(TROCAS):
        if END and a >= END:
            continue
        dur = b - a
        args += ['-ss', f'{off:.3f}', '-t', f'{dur + 0.2:.3f}', '-i', f'{D}/tk/tk{tk}.mp4']
        idx = len([x for x in args if x == '-i']) - 1
        chains.append(f"[{idx}:v]fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,"
                      f"setsar=1,trim=duration={dur:.3f},setpts=PTS-STARTPTS+{a:.3f}/TB[r{k}]")
        chains.append(f"{last}[r{k}]overlay=0:0:eof_action=pass:enable='between(t,{a:.3f},{b - 0.001:.3f})'[v{k}]")
        last = f'[v{k}]'
    chains.append(f"{last}{','.join(legendas())}[vout]")
    fc = ';\n'.join(chains)
    open(f'{D}/filter.txt', 'w').write(fc)
    args += ['-filter_complex_script', f'{D}/filter.txt', '-map', '[vout]', '-map', '0:a',
             '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p',
             '-c:a', 'copy', '-movflags', '+faststart']
    if END:
        args += ['-t', str(END)]
    args.append(OUT)
    subprocess.run(args, check=True)
    print(OUT)

main()
