# MEV AD001 · Neurologista e a camada (edição em andamento, 10/12)

Briefing: doc "MEV US - R1 - BRYAN - AD001 a AD016" (`1G7ZTpd6FpeK4SsATtst--mKCcf0X7bxqHj6R4n3uTyc`), aba AD001.
Referência: BioRoot B06 (Drive `1xSsGZEYVZvgRcXwQsgW9cNeWWapgzAuD`).

## Material
- Avatar: os 2 clipes de 8 s que o Igor mandou (médico de jaleco, 720x1280).
- Voz: o mp3 que o Igor mandou (4:22), com os 3 ganchos em sequência e depois o corpo e o CTA
  (transcrição com tempos em `locucao-transcricao.txt`). Cortes: gancho 1 0–13,15 s · gancho 2 13,15–19,8 ·
  gancho 3 19,8–32,1 · corpo + CTA 32,1–fim.
- H1 = gancho 1 + corpo/CTA = 4:03. O briefing pede 2:30 a 3:00, mas a copy literal não cabe nisso.
- Takes: banco MEV do Creative Lab (`lab_takes`, TK 029–128) + os TikToks do briefing.

## Geração na vast (MiniMax, lip sync com a voz do Igor)
Enfileirado em 09/12 ~23h50 (`vast-lipsync-batch.json`, template "MiniMax H3 FL2VA Pruned PDD 8 Steps With Sound",
704x1280, 24 fps): AD001_lip_hook1, AD001_lip_body, AD001_lip_hook2, AD001_lip_hook3. Mais 2 animações de 6 s:
AD001_ai_nariz_cerebro e AD001_ai_cerebro_limpando. A fila tinha ~130 tarefas de outra produção na frente.

## Montagem
`build.py <base_do_medico.mp4> <saida.mp4>`: tela dividida no gancho (médico em cima, takes embaixo), b-roll quadrado
no peito a cada 3–5 s, legenda fixa (Inter Bold, branca com contorno), CTA com "Watch the full presentation" e seta.
Quando o lip sync sair: juntar hook1 + body numa base de 720x1280 e rodar o build. Depois a revisão quadro a quadro do H1;
H2 e H3 só depois (troca só o gancho).
