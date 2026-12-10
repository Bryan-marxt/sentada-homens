import sys, os, json, subprocess, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build import *
plan = json.load(open('plano/plano.json'))
bd = dur('aud/BODY.mp3')
for hook, v in plan['versoes'].items():
    hd = v['cenas'][0]['dur']; c0 = hd + bd
    v['overlays'] = [o for o in v['overlays'] if o['tipo'] != 'texto']
    for s, ph, d, lines in CARDS:
        a = (hd if s == 'BODY' else c0) + at(s, ph) - 0.05
        v['overlays'].append({'tipo': 'texto', 'ini': round(a, 3), 'fim': round(a + d, 3), 'texto': lines, 'estilo': 'caixa'})
    v['overlays'].sort(key=lambda o: o['ini'])
json.dump(plan, open('plano/plano.json', 'w'), ensure_ascii=False)
ts = int(time.time())
r = subprocess.check_output(['curl', '-s', '-X', 'POST', '-H', 'x-clipe-token: ' + os.environ['CLIPE_TOKEN'], '--data-binary', '@plano/plano.json',
     f'https://ahliaembcalfrpmauwpk.supabase.co/functions/v1/receber-clipe?pasta=CHR_AD001&nome=plano_{ts}.json'])
print(r.decode())
for h, v in plan['versoes'].items(): print(h, round(v['cenas'][0]['dur'] + v['cenas'][1]['dur'], 2), {t: sum(1 for o in v['overlays'] if o['tipo'] == t) for t in ('dividida', 'insert', 'texto', 'seta')}, len(v['legendas']))
