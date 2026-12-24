# Task: Legenda Burnada + Direção de Arte de Reação (Reaction Ads / Cortes de podcast)

> **Agente**: Sofia Estática 🖼️ (`agents/static-creator`)
> **Usada quando**: uma peça do lote usa o formato `reaction-ads` (sub-modo do Vitor) ou `cortes-de-podcast` — Sofia entrega a DIREÇÃO DE ARTE do vídeo (legenda, PiP, elementos fixos), não o roteiro
> **Fonte canônica**: `pipeline/data/formatos-criativos.yaml` (formato `reaction-ads`, seções `sistema_de_legenda`, `estrutura_pip`, `cod_vs_native`)
> **Gate**: GA-05 (compliance/direção de arte — anti-referências e regra COD/Native)

---

## Objetivo

Converter o script de Reaction Ads do Vitor (ou o corte de podcast) em uma DIREÇÃO DE ARTE executável: sistema de legenda burnada (fonte, tamanho, fundo, destaque de palavra por cor/peso), layout PiP (Variação A ou B) e elementos fixos (logo, badge AO VIVO, timestamp). O editor recebe isto e monta o vídeo sem fazer nenhuma pergunta.

## Princípio

**A legenda é estratégia, não acessibilidade.** 85% dos vídeos são consumidos sem áudio — quem não burna legenda joga fora metade da audiência. A legenda burnada é DADO, não opcional (`formatos-criativos.yaml` → `reaction-ads.sistema_de_legenda.principio` e `convencoes_de_producao.principios_inegociaveis`). O mesmo DNA de legenda (blocos curtos, destaque de palavra em cor) vale para `cortes-de-podcast` — a fonte cita "Legenda estilo podcast cortado" como referência positiva.

## Inputs (ler nesta ordem)

| Arquivo | O que extrair |
|---------|---------------|
| `pipeline/data/formatos-criativos.yaml` (formato `reaction-ads`) | Sistema de legenda, estrutura PiP A/B, elementos fixos, os 5 ângulos, regra COD vs Native, anti-referências |
| Script do Vitor (peça de vídeo do lote, formato `reaction-ads`) | Ângulo (Choque/Ironia/Ensino/Anúncio/Prova), blocos de fala, prova em tela, CTA, oferta (COD/Native) |
| `output/fundacao/destino-do-clique.md` | Oferta (COD Europa vs Native Ads) — define o acento de cor da legenda |
| `pipeline/data/compliance-claims.yaml` | Proibições por plataforma × nicho (aplicar antes de escrever direção de arte) |

## Sistema de legenda burnada (lei — de `reaction-ads.sistema_de_legenda`)

| Parâmetro | Valor obrigatório |
|-----------|-------------------|
| **Fonte** | Família **Inter 600 (Semibold)** |
| **Tamanho** | 28-34px equivalente em 1080p (20-24px em 720p) |
| **Cor padrão** | Branco (#FFFFFF) |
| **Fundo** | Retângulo preto 80% de opacidade, border-radius 2px, padding lateral 8px |
| **Posição** | Terço inferior do frame — **NUNCA sobre o rosto do operador no PiP** |
| **Limite** | Máximo 2 linhas por bloco — quebra mais rápido |
| **Animação** | Fade in simples 100ms — sem efeito de digitação, sem pop genérico |

**Destaque de palavra** (1-2 palavras em destaque máximo por bloco):

| Tipo de destaque | Cor | Peso |
|------------------|-----|------|
| COD Europa | #B08050 (cobre) | 900 |
| Native Ads | #3A8A72 (verde petróleo claro) | 900 |
| Número / dado | #D4A017 (amarelo âmbar) | 900 |
| Alerta / crítica | #E06040 (vermelho sóbrio) | 700 |

**Proibido na legenda** (vai para GA-05 se aparecer):
- Emoji excessivo (🔥💸✅) — estilo Telegram motivacional, zero compatibilidade com o tom.
- Música motivacional cortando a voz; "lo-fi beats" genérico.
- Transições com efeito (swoosh, zoom dramático, glitch, partículas) — só corte seco ou fade simples.

## Layout PiP (de `reaction-ads.estrutura_pip`)

| Variação | Nome | Uso | Detalhe |
|----------|------|-----|---------|
| **A** | PiP Canto Inferior Direito | Padrão Reels/TikTok | PiP ~28% da largura, canto inferior direito; fundo do PiP levemente mais escuro que a prova (separa sem borda); operador na altura em que a legenda ainda é legível acima dele |
| **B** | Faixa Lateral | Alternativo Feed / LinkedIn | Faixa lateral de 30-32% com operador empilhado vertical; prova domina; divisão vertical chama atenção no scroll lento |

**Regra de proporção inegociável**: a **prova ocupa 60-70% do frame** (a prova é a estrela); o **operador em PiP ocupa 25-30%** e NUNCA é maior que a prova.

## Elementos fixos (de `reaction-ads.estrutura_pip.elementos_fixos`)

- **Logo do operador** no canto superior direito, Inter 600, branco 35% de opacidade — discreto, para brand recall sem competir com a prova.
- **Badge "AO VIVO"** (opcional) no canto superior esquerdo, fundo vermelho #C0392B, texto Inter 700 branco. Usar em **Choque** e **Anúncio**; **NÃO usar em Ensino** (quebra o didatismo).
- **Timestamp contextual** (opcional): "Ontem às 14h22", Inter 400 cinza, fundo preto 70% — quando o dado precisa de âncora temporal para credibilidade.

## Regra COD vs Native (de `reaction-ads.cod_vs_native` — vira GA-05)

Os 5 ângulos se aplicam a AMBAS as ofertas; a diferença é o CONTEÚDO da prova e o VOCABULÁRIO — não a estrutura. O ACENTO DE COR muda:
- **COD Europa** → destaques em cobre #B08050. Prova em euro (Shopify "€"), fornecedores, operação Europa.
- **Native Ads** → destaques em verde petróleo #3A8A72. Prova em painel Taboola/MGID, CPA/CPC real.

**NUNCA misturar os dois acentos no mesmo vídeo.** Quando o ad serve ambas as ofertas, usar o acento da oferta primária e mencionar a outra apenas no CTA oral.

## Processo

1. **Identificar o ângulo** do script (Choque / Ironia / Ensino / Anúncio / Prova) e ler a subseção correspondente em `reaction-ads.cinco_angulos` — cada ângulo tem `legenda_estilo`, `badge_ao_vivo` e `pip` recomendados.
2. **Definir a oferta** (COD vs Native) a partir do `destino-do-clique.md` → travar o acento de cor da legenda.
3. **Escolher a Variação PiP** (A ou B) conforme plataforma-alvo do script (Reels/TikTok = A; Feed/LinkedIn = B; Ensino em LinkedIn = B).
4. **Legendar bloco a bloco**: para cada bloco de fala do script, escrever o texto da legenda (≤2 linhas) e marcar as 1-2 palavras de destaque com a cor/peso da tabela (número→âmbar, oferta→cobre/verde, alerta→vermelho).
5. **Posicionar elementos fixos**: logo sempre; badge AO VIVO conforme o ângulo; timestamp só quando o dado pede âncora temporal.
6. **Rodar o checklist de anti-referências e compliance** (abaixo).
7. **Entregar** a direção de arte no campo `DIREÇÃO DE ARTE (REAÇÃO)` da peça de vídeo do lote (o corpo do script é do Vitor; Sofia só preenche este bloco).

## Checklist de anti-referências (de `reaction-ads.anti_referencias` — reprova no GA-05)

- [ ] **Sem coach gritando em fundo neon** (roxo/laranja gradiente, roupa de palco, gesticulação excessiva)
- [ ] **Sem ostentação alugada** (carro de luxo, mansão, hotel 5 estrelas sem contexto operacional)
- [ ] **Sem emoji excessivo** na legenda (🔥💸✅ estilo Telegram)
- [ ] **Sem música em destaque** cortando a voz (voz do operador em primeiro plano)
- [ ] **Sem transição com efeito** (swoosh, zoom, glitch, partículas) — só corte seco ou fade
- [ ] **Prova em 60-70% do frame**; operador em PiP nunca maior que a prova
- [ ] **Um único acento de cor** por vídeo (COD cobre OU Native verde — nunca os dois)
- [ ] **Badge AO VIVO** presente só nos ângulos permitidos (Choque/Anúncio) e ausente em Ensino
- [ ] **Legibilidade da legenda** garantida acima do PiP (legenda nunca sobre o rosto)
- [ ] **Compliance por plataforma × nicho** (`compliance-claims.yaml`) na prova em tela e na legenda

## Formato do output (bloco na peça de vídeo do lote)

```markdown
**DIREÇÃO DE ARTE (REAÇÃO)** — formato: reaction-ads | ângulo: {Choque/Ironia/Ensino/Anúncio/Prova} | oferta: {COD Europa | Native Ads}

- **PiP**: Variação {A — Canto Inferior Direito | B — Faixa Lateral} — prova 60-70% / operador 25-30%
- **Acento de cor** (oferta): {cobre #B08050 | verde petróleo #3A8A72}
- **Elementos fixos**: logo (Inter 600, 35% opacidade, sup. dir.){; badge AO VIVO (sup. esq.) se Choque/Anúncio}{; timestamp "{texto}" se âncora temporal}

**LEGENDA BURNADA** (Inter 600, terço inferior, ≤2 linhas/bloco, fundo preto 80%):
| # | Texto do bloco | Palavra(s) em destaque | Cor/peso |
|---|----------------|------------------------|----------|
| 1 | {texto ≤2 linhas} | {palavra} | {âmbar #D4A017 900 / cobre #B08050 900 / verde #3A8A72 900 / vermelho #E06040 700} |
| 2 | ... | ... | ... |

**RESULTADO DO CHECKLIST**: {todos os itens de anti-referência OK, ou lista de correções}
```

Para **`cortes-de-podcast`**: mesmo sistema de legenda (blocos curtos, destaque de palavra em cor), sem a estrutura PiP/prova (o frame é o corte da fala). Reutilizar a tabela de LEGENDA BURNADA e o checklist de legenda; omitir o bloco de PiP e a regra COD/Native (não se aplica a menos que o corte seja de oferta COD/Native).

## Quando NÃO executar

- Peça não usa formato `reaction-ads` nem `cortes-de-podcast` → esta task não se aplica (usar `tasks/ads-imagem.md`).
- Sem script do Vitor para o formato `reaction-ads` → devolver ao Capitão (a direção de arte segue o roteiro; sem roteiro não há o que legendar).
- Ângulo não corresponde a nenhum dos 5 de `reaction-ads.cinco_angulos` → registrar exceção com o Capitão antes (não inventar ângulo fora da fonte).
