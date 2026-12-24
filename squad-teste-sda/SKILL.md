---
name: maquina-de-ads
description: >-
  Squad "Máquina de ADS Milionários" v2.0 (Antoni Dinamar, mentorado do Igor): 9 agentes comandados
  pelo Capitão que produzem LOTES de 30-50+ anúncios de imagem e vídeo (hook bank de 80+ hooks,
  blueprints de 7 arquétipos campeões, scripts com shot list, ads estáticos, review anti-IA/compliance,
  matriz de teste e diagnóstico de métricas por rodada). Use SÓ quando o pedido citar a "máquina de ads",
  o "squad do Antoni", o Capitão, ou os comandos do squad (/run, /resume, /status, /next, /rodada,
  /hook-blitz, /reply-videos, /retail-expose). Não substitui a TG Copy na esteira.
---

# Máquina de ADS Milionários (squad do Antoni) — como rodar como skill

O squad foi feito para rodar como **projeto** do Claude Code (pasta própria com `.claude/CLAUDE.md`, `STATE.json`
e `output/`). Esta pasta da skill é substituída a cada atualização, então **nunca grave campanha aqui dentro**.

## 1. Abrir o espaço de trabalho da campanha
1. Pasta da campanha: `~/squads/maquina-de-ads/<produto-ou-teste>/` (um por produto/teste).
2. Se ainda não existe, copie esta skill inteira para lá (sem sobrescrever o que já houver):
   `mkdir -p ~/squads/maquina-de-ads/<nome> && cp -rn <pasta desta skill>/. ~/squads/maquina-de-ads/<nome>/`
3. Daí em diante, todo caminho do squad (`STATE.json`, `output/…`, `agents/…`, `pipeline/…`) é relativo a essa pasta.

## 2. Seguir o squad à risca
- Leia `.claude/CLAUDE.md` da pasta da campanha e siga como instrução do projeto (Capitão primeiro, checkpoints
  C1-C5, gates GA-01..GA-10, `STATE.json` como fonte da verdade).
- Os comandos ficam em `.claude/skills/<comando>/SKILL.md` (run, resume, status, next, rodada, hook-blitz,
  reply-videos, retail-expose). Quando o usuário digitar `/run` etc., leia o arquivo do comando e execute.
- Manual completo: `MANUAL-COMPLETO.md`. Pipeline: `pipeline/pipeline.yaml`. Manifesto: `squad.yaml`.

## 3. Regras da casa (Igor) por cima do squad
- Resultado do squad é **rascunho para revisão**. Anúncio de produto que já existe só vira entrega como remessa no
  Creative Lab (TG Copy / tarefa `gerar_remessa`); produto novo passa pela esteira de Ofertas.
- Copy modelada de anúncios validados do MESMO nicho (base de dissecação da Spy Library, só infoproduto).
- Imagem/vídeo de IA: Nano Banana Pro / Veo 3 (não Midjourney/Flux/Higgsfield), sem texto na tela.
- Em fila (máquina 24h) não há humano para os checkpoints: pare no checkpoint, grave o que tem no resultado da
  tarefa e devolva pedindo a decisão, em vez de aprovar sozinho.
