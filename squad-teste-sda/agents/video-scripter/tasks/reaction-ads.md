---
task: "Reaction Ads (Vídeo de Reação com PiP — 5 ângulos)"
order: 5
input: |
 - blueprints-arquitetura: output/fundacao/blueprints-arquitetura.md (peça-mãe cujo formato-alvo é Reaction Ads — quando existe)
 - brief-de-criativos: output/fundacao/brief-de-criativos.md (matriz: ângulo de Reaction + oferta COD ou Native por peça)
 - recon-criativos: output/fundacao/recon-criativos.md (as PROVAS REAIS disponíveis — prints/dashboards/cases/depoimentos mineradas pela Rita)
 - hook-bank: output/hook-bank.md (ganchos aprovados no C3; os ganchos de 3s por ângulo entram no bank)
 - destino-do-clique: output/fundacao/destino-do-clique.md (para onde o CTA aponta)
 - voz-do-expert: output/fundacao/voz-do-expert.md (CONDICIONAL — quem opera/reage grava)
 - data-formatos: pipeline/data/formatos-criativos.yaml (formato reaction-ads — 5 ângulos, PiP A/B, legenda burnada, CTA por ângulo, COD vs Native)
output: |
 - Seção "REACTION ADS" em output/rodada-NN/scripts-video.md — vídeos de reação com ângulo declarado, prova em 60-70%, PiP A/B, legenda burnada e CTA por ângulo
---

# Reaction Ads (Vídeo de Reação com PiP — 5 ângulos)

Produz o formato NOVO da v2.0: um operador real reage AO VIVO a uma prova real (print, dashboard, case, depoimento, ad concorrente) com a tela aberta. Converte pela **autenticidade** — "operador reagindo a prova real, sem filtro" `[fonte: pipeline/data/formatos-criativos.yaml §reaction-ads]`. Estruturalmente diferente de todos os outros formatos: o eixo é a REAÇÃO a um artefato de prova, não a narração de um roteiro.

## Pré-condição

Este formato SÓ se aplica quando existe **PROVA REAL verificável** no recon da Rita (print de Shopify, dashboard Taboola/MGID, screenshot de resultado de aluno, foto em evento oficial, ad concorrente para criticar práticas). Sem prova filmável, reportar ao Capitão que o formato RCT sai da matriz — nunca fabricar dashboard ou depoimento (viola acreditabilidade `[fonte: pipeline/data/metodo-vvn-destilado.md]` e compliance GA-05).

## Mini-fluxo (5 passos)

### Passo 1: Escolher 1 dos 5 ângulos
Cada peça de Reaction roda UM ângulo. A escolha vem do brief/matriz da Helena e do tipo de prova disponível `[fonte: pipeline/data/formatos-criativos.yaml §reaction-ads.cinco_angulos]`:

| Ângulo | Premissa | Prova típica | Awareness |
|--------|----------|--------------|-----------|
| **01 Choque** | Reage a print de resultado ALTO de aluno | Shopify em euro, WhatsApp de aluno, extrato Wise/Pioneer | Most-aware / retargeting |
| **02 Ironia** | Reage a guru fake / promessa absurda (anti-fake — SEMPRE apagar @ e nome) | Ad concorrente exagerado, post de número impossível, DM suspeita | Topo / meio |
| **03 Ensino** | Comenta erro comum com didatismo, sem ridicularizar | Painel com CPA ruim, erro de estrutura no Taboola, loja com conversão 0 | Topo / meio (maior retenção) |
| **04 Anúncio** | Reage a parceria/conquista nova (credential angle) | Foto no palco Afiliados Brasil, confirmação de parceria, acesso a painel de embaixador | Most-aware |
| **05 Prova** | Reage ao PRÓPRIO dashboard — skin in the game | Shopify da marca própria, Realize com campanha própria, operação real | Most-aware |

### Passo 2: Montar a prova em 60-70% do frame
A prova é a estrela `[fonte: pipeline/data/formatos-criativos.yaml §reaction-ads.convencoes_de_producao]`:
- **Prova ocupa 60-70% do frame** (print/dashboard/case/depoimento). Rolar a tela devagar para o número aparecer; dizer o número em voz alta (reforço auditivo do visual).
- Selecionar a prova do recon conforme o ângulo (tabela do Passo 1) e a oferta (COD vs Native, Passo abaixo).
- Ironia: SEMPRE cortar/apagar @ e nome do criticado — critica práticas, não pessoas.
- Anúncio: apagar dados sensíveis de e-mails/documentos.

### Passo 3: Definir PiP A/B
Rosto de quem reage entra em Picture-in-Picture, NUNCA maior que a prova (25-30% do frame) `[fonte: pipeline/data/formatos-criativos.yaml §reaction-ads.estrutura_pip]`:
- **Variação A — PiP Canto Inferior Direito** (~28% da largura, canto inf. direito): padrão Reels/TikTok. Fundo do PiP levemente mais escuro que a prova. Choque e Anúncio usam A.
- **Variação B — Faixa Lateral** (30-32%, operador empilhado vertical): alternativo Feed/LinkedIn, ideal para scroll lento. Ensino e Prova admitem B.
- **Elementos fixos:** logo "MB" canto sup. direito (Inter 600, branco 35% opacidade); Badge "AO VIVO" (fundo #C0392B, Inter 700) SÓ em Choque e Anúncio (NÃO em Ensino — quebra o didatismo); timestamp contextual opcional quando o dado precisa de âncora temporal.
- Definir a variação como par A/B de teste sobre a mesma prova quando a matriz pedir.

### Passo 4: Aplicar o sistema de legenda burnada
A legenda é estratégia, não acessibilidade — o ad funciona sem som (85% consomem sem áudio). É dado, não opcional `[fonte: pipeline/data/formatos-criativos.yaml §reaction-ads.sistema_de_legenda]`:
- **Fonte:** Inter 600 (Semibold), 28-34px em 1080p. Cor padrão branco (#FFFFFF), fundo retângulo preto 80%, border-radius 2px.
- **Posição:** terço inferior — NUNCA sobre o rosto do operador no PiP. Máximo 2 linhas por bloco. Fade in 100ms, sem efeito de digitação.
- **Destaque de palavra (1-2 por bloco, peso 900):** COD Europa → cobre #B08050; Native → verde petróleo #3A8A72; número/dado → âmbar #D4A017; alerta → vermelho sóbrio #E06040 (peso 700). Ensino: termos técnicos em azul claro #6AABDF.
- **Proibido:** emoji excessivo (🔥💸✅), música cortando a voz, transições com efeito (swoosh/zoom/glitch). Só corte seco ou fade.

### Passo 5: CTA por ângulo
Cada ângulo tem seu CTA (on-screen + oral) `[fonte: pipeline/data/formatos-criativos.yaml §reaction-ads.cinco_angulos]`:
- **Choque:** "APLICAR AGORA" — "Se você quer fazer o mesmo, o link tá aqui embaixo."
- **Ironia:** "VER O MÉTODO REAL" — "Se você quer o método que funciona de verdade, o link tá aqui."
- **Ensino:** "QUERO APRENDER DO CERTO" — "Se você não quer cometer esse erro, o link tá aqui."
- **Anúncio:** "QUERO ESSE ACESSO" — "Quem tá comigo tem acesso a esse canal."
- **Prova:** "QUERO FAZER O MESMO" — "É o que a mentoria entrega — você faz o mesmo comigo do lado."
- CTA compatível com o destino-do-clique (GA-06).

## COD vs Native (não misturar acentos)
Os 5 ângulos servem a AMBAS as ofertas — a diferença está no CONTEÚDO da prova e no VOCABULÁRIO, não na estrutura `[fonte: pipeline/data/formatos-criativos.yaml §reaction-ads.cod_vs_native]`:
- **COD Europa:** prova em euro (Shopify '€', dashboard de [SUA MARCA], operação Espanha/Itália), vocabulário "moeda forte / COD / ecossistema", acento visual cobre #B08050.
- **Native Ads:** painel Taboola Realize / MGID, CPC Meta vs Native, vocabulário "Mar Azul / bid control / advertorial", acento visual verde petróleo #3A8A72.
- **Regra de mistura:** quando o ad serve às duas ofertas, usar UM acento e mencionar a outra só no CTA oral. **NUNCA misturar os dois acentos no mesmo vídeo** (Vera reprova em GA-06/direção de arte).

## Ganchos de 3s (do bank)
Cada ângulo traz ganchos de 3s pré-catalogados no data file; o hook usado entra no `output/hook-bank.md` com número H{NN} (zero hooks órfãos). Ex. Choque: "Cara, olha isso aqui — acabei de receber esse print agora..."; Ensino: "Olha o que esse cara fez de errado — e por que queimou R$ 3 mil em 1 noite." `[fonte: pipeline/data/formatos-criativos.yaml §reaction-ads.cinco_angulos]`

## Formato de Output (por peça)

```markdown
### [R{rodada}-{angulo}-RCT-{hook}] — {ângulo Reaction} × {COD | Native}
- **Formato:** Reaction Ads | **Ângulo:** {01 Choque | 02 Ironia | 03 Ensino | 04 Anúncio | 05 Prova}
- **Oferta / acento:** {COD Europa — cobre #B08050 | Native — verde petróleo #3A8A72} (acento único, sem mistura)
- **Prova (60-70% do frame):** {print/dashboard/case} — fonte: {recon-criativos.md} (dados sensíveis apagados)
- **PiP:** {A — Canto Inf. Direito | B — Faixa Lateral} | **Badge AO VIVO:** {sim (Choque/Anúncio) | não}
- **Plataforma/placement:** {Reels/TikTok 15-45s | Feed 30-60s | LinkedIn 30-60s} (de formatos-criativos.yaml)
- **Hook usado:** H{NN} (alternativos: H{NN}, H{NN}) | **Par:** {safe | intrigante} de [ID]

| Tempo | Vídeo (prova + PiP) | Áudio/Fala (voz em 1º plano) | Legenda burnada (destaque por cor) |
|-------|---------------------|------------------------------|-------------------------------------|
| 0:00-0:03 | prova abre + PiP {A/B} | Hook 3s H{NN}: "..." | "..." (destaque: {palavra em cor}) |
| 0:03-... | rola a prova, aponta o dado | reação + explicação | "..." |
| final | ... | CTA oral do ângulo | "{CTA on-screen}" |

**CTA:** on-screen "{CTA do ângulo}" + oral "{fala do CTA}"
```

## Quality Checklist

- [ ] 1 dos 5 ângulos declarado por peça (Choque/Ironia/Ensino/Anúncio/Prova)
- [ ] Prova REAL verificável com fonte no recon; dados sensíveis apagados; @ e nome apagados no ângulo Ironia (GA-05)
- [ ] Prova ocupa 60-70% do frame; PiP ≤ 25-30%, NUNCA maior que a prova
- [ ] PiP A/B definido (A canto inf. direito / B faixa lateral); Badge "AO VIVO" só em Choque e Anúncio
- [ ] Legenda burnada em 100% do vídeo (Inter 600, terço inferior, fora do rosto, ≤2 linhas, destaque 1-2 palavras por bloco)
- [ ] Acento de cor único — COD (cobre) OU Native (verde petróleo), NUNCA os dois no mesmo vídeo
- [ ] Voz em 1º plano; sem música cortando a voz; sem emoji excessivo; sem transição com efeito
- [ ] Hook de 3s do bank com H{NN} (zero hooks órfãos)
- [ ] CTA por ângulo (on-screen + oral) compatível com o destino (GA-06)
- [ ] Duração dentro da faixa da plataforma (Reels/TikTok 15-45s, Feed/LinkedIn 30-60s)
- [ ] Par safe/intrigante quando a matriz pedir (GA-03)
- [ ] ID no padrão R{rodada}-{angulo}-RCT-{hook} (GA-07)
