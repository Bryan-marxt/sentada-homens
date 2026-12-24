# Task: Mapa de Ângulos

> **Agente:** Helena Ângulo 🧭 (`agents/angle-strategist`)
> **Step do pipeline:** step-03-mapa-de-angulos (também re-executada no step-R3 opção "novo ângulo" e em missões DIVERSIFICAR)
> **Output:** `output/fundacao/mapa-de-angulos.md`
> **Princípio:** "Ângulo sem awareness compatível é desperdício de budget."

---

## Pré-condições (verificar ANTES de começar)

| Condição | Onde verificar | Se falhar |
|----------|----------------|-----------|
| GA-01 aprovado (destino caracterizado) | `output/fundacao/destino-do-clique.md` existe com os 5 campos | PARAR — devolver ao Capitão; sem destino não há mapa |
| Briefing calibrado aprovado no C1 | `output/fundacao/briefing-calibrado.md` | PARAR — devolver ao Capitão |
| Recon completo | `output/fundacao/recon-criativos.md` + `avatar-verbatim.md` | PARAR — Rita precisa concluir o step-02 |

## Insumos

1. `output/fundacao/briefing-calibrado.md` — awareness (1-5), sofisticação (1-5), plataformas, formatos liberados, modo de compliance
2. `output/fundacao/recon-criativos.md` — ângulos que concorrentes já martelam (saturação)
3. `output/fundacao/avatar-verbatim.md` — quotes literais de dor/desejo/objeção (matéria-prima)
4. `output/fundacao/destino-do-clique.md` — mecanismo, promessa, awareness assumido, modo de CTA
5. `pipeline/data/angulos-headline.yaml` — os 13 ângulos canônicos com códigos-base
6. `pipeline/data/eixos-de-variacao.yaml` — 6 eixos + regras de awareness
7. `pipeline/data/formatos-criativos.yaml` — 15 formatos + Reaction Ads (quando_usar por nicho×awareness) — fonte da coluna FORMATO
8. `pipeline/data/makepeace-177-destilado.md` — emoção dominante (M-00), arquétipo Switch Sides (M-08/M-09)
9. `pipeline/data/metodologia-copy10x.md` — decisão vender-clique-vs-solução (§1.2)
10. `pipeline/data/playbook-saude.md` — arquétipos de ângulo de saúde (só em campanhas do nicho)

## Passos

### 0. PASSO 0 — Emoção dominante e abordagem (antes de qualquer ângulo)
- **Emoção dominante**: clusterizar as quotes de `avatar-verbatim.md` (+ recon) por emoção residente (medo, ceticismo, revolta, frustração, desejo, esperança); a DOMINANTE é a de maior frequência + intensidade nas quotes — exigir ≥2 quotes literais como evidência; registrar também até 2 emoções SECUNDÁRIAS com suas quotes [padrao-de-mercado — procedimento operacional]. Todo ângulo é uma PONTE para uma emoção JÁ residente — o benefício não abre frio `[fonte: pipeline/data/makepeace-177-destilado.md §M-00/M-11]`. **Regra de coerência com o passo 3:** o ângulo prioritário nº1 ativa a emoção DOMINANTE; os demais priorizados podem ativar as SECUNDÁRIAS — é isso que garante famílias emocionais distintas sem abandonar o M-00 (a ponte de CADA ângulo é para uma emoção já residente, não necessariamente a mesma). Registrar no bloco de abertura do mapa.
- **Abordagem de copy**: decidir, pelo destino do clique, entre VENDER O CLIQUE (produto oculto, curiosidade — destino advertorial/pré-venda/VSL-tease) e VENDER A SOLUÇÃO (qualifica e revela o produto — destino página de produto/low ticket) `[fonte: pipeline/data/metodologia-copy10x.md §1.2]`. Registrar no bloco de abertura — ela governa o tom de todos os ângulos.

### 1. Extrair o perfil estratégico da campanha
Do briefing + destino, consolidar em bloco de abertura do mapa: emoção dominante (passo 0), abordagem (passo 0), awareness dominante (com evidência), sofisticação, mecanismo/promessa do destino, modo de CTA, ângulos saturados no recon, formatos liberados (pergunta 5).

### 2. Avaliar os 14 arquétipos de ângulo, um a um
Para CADA um dos 13 ângulos de `pipeline/data/angulos-headline.yaml` **+ o arquétipo Switch Sides / Anti-categoria** (`pipeline/data/makepeace-177-destilado.md §M-08/M-09`), aplicar os 5 critérios (usar Prompt 5 de `knowledge/prompts.md`). Em campanha de saúde, puxar também os arquétipos de `pipeline/data/playbook-saude.md` (contrarian, "MUP maior"):

1. **Compatibilidade de awareness** — usar a tabela awareness→família de `knowledge/frameworks.md` §2. Regra dura: awareness do criativo ≤ awareness do destino (GA-06).
2. **Veto de sofisticação** — sofisticação 4-5 veta promessa direta (RES/FAC entram só em versão mecanismo/curiosidade). `[fonte: EXTRACT-EVALDO-S09-11.md]`
3. **Sustentação pelo destino** — o destino entrega o que o ângulo insinua? (ex.: ângulo GRA sem item grátis real no destino = vetado).
4. **Saturação** — ângulo martelado pelos concorrentes só entra com eixo de diferenciação explícito (EIX-01/EIX-06) ou é descartado. **Regra Switch Sides**: se a categoria convergiu (sofisticação 4-5, todos com a mesma promessa), o mapa DEVE incluir ao menos um ângulo "opção 3" — Switch Sides / Anti-categoria, que ataca o golpe da própria categoria e junta-se ao lead cético, em vez de gritar mais alto o mesmo `[fonte: pipeline/data/makepeace-177-destilado.md §M-08/M-09]`.
5. **Matéria-prima** — existe quote do avatar-verbatim ou prova do recon que alimente o ângulo? Ângulo sem matéria-prima é hipótese fraca.

### 3. Priorizar ≥3 ângulos distintos
Selecionar 3-5 ângulos (mínimo 3 — exigência do GA-03) de FAMÍLIAS EMOCIONAIS diferentes — usar a tabela "Famílias emocionais dos 14 arquétipos" de `knowledge/frameworks.md` §1 (a régua objetiva do veto 3: ≥3 priorizados = ≥3 famílias distintas). Para cada priorizado, registrar: a **emoção dominante** que ele ativa (do passo 0), o mecanismo/UMP que o sustenta, o awareness alvo, o(s) **FORMATO(S)** propostos (de `pipeline/data/formatos-criativos.yaml`, por fit nicho×awareness, ∩ formatos liberados), 2-3 eixos de variação recomendados e a evidência do recon.

Teste ácido por ângulo: sobrevive ao one-line pitch <30s? `[fonte: EXTRACT-MOD-14-16.md]`

### 4. Atribuir os códigos de 3 letras
Conforme `pipeline/protocols/nomenclatura.md`:
- 3 letras maiúsculas, sem acento, da palavra dominante do nome do ângulo;
- Colisão → o segundo troca a 3ª letra pela próxima consoante distintiva;
- Código atribuído NÃO muda entre rodadas — em rodada N, reutilizar os códigos já registrados no mapa anterior e apenas ADICIONAR novos;
- Registrar a tabela na seção "Códigos de Ângulo" — ela é a ÚNICA fonte válida dos códigos da campanha (Dante depende dela no GA-07).

### 5. Registrar descartes
Todo ângulo avaliado e não priorizado entra na seção "Ângulos Fora da Rodada" com motivo de 1 linha (awareness incompatível / sofisticação veta / destino não sustenta / saturado sem diferenciação / sem matéria-prima).

### 6. Gravar o output
Gravar `output/fundacao/mapa-de-angulos.md` no template abaixo e seguir IMEDIATAMENTE para `tasks/dimensionar-matriz.md` (o dimensionamento entra no brief). Ao final do step-03, o mapa + brief seguem para o **Estêvão Estrutura 🏛️** (`agents/structure-modeler`), que escolhe o arquétipo de esqueleto por ângulo×awareness×formato — fluxo **Helena → Estêvão → C2**.

## Template do Output

```markdown
# Mapa de Ângulos — [Produto/Campanha]

> Gerado em: [data] | Rodada: R[NN] | Step: 03 | Autor: Helena Ângulo 🧭

## Perfil Estratégico
- EMOÇÃO DOMINANTE + SECUNDÁRIAS (PASSO 0): [dominante — ex. "revolta com o sistema" | até 2 secundárias] — evidência: [≥2 quotes do avatar-verbatim]
- ABORDAGEM (PASSO 0): [VENDER O CLIQUE / VENDER A SOLUÇÃO] — justificativa: [destino do clique]
- AWARENESS DOMINANTE: [1-5] — evidência: [do recon]
- SOFISTICAÇÃO: [1-5] — [efeito: ex. "4 → promessa direta vetada; Switch Sides obrigatório"]
- MODO DE DOUTRINA por ângulo: [VVN / arquétipo clássico] — regra: sofisticação 4-5 OU destino de confiança → VVN; sof. 1-3 com prova → clássico permitido; NUNCA misturar modos na mesma peça `[fonte: pipeline/data/precedencia-doutrinas.md CONFLITO 1]`
- DESTINO: [tipo] — mecanismo: [X] | promessa: [Y] | CTA: [tease/direto]
- FORMATOS LIBERADOS: [pergunta 5]
- ÂNGULOS SATURADOS NO MERCADO: [lista do recon-criativos]

## Avaliação dos 14 Arquétipos (13 + Switch Sides)
| Ângulo | Awareness | Sofisticação | Destino sustenta? | Saturação | Matéria-prima | Veredito |
|--------|-----------|--------------|-------------------|-----------|---------------|----------|
| [os 13 + Switch Sides, um por linha] | ✓/limítrofe/✗ | ✓/✗ | ✓/✗ | livre/saturado | [quote/prova ou "—"] | PRIORIZADO/DESCARTADO |

## Ângulos Priorizados ([N])
### 1. [CÓDIGO] — [Nome do ângulo]
- EMOÇÃO DOMINANTE ATIVADA: [qual emoção do passo 0 este ângulo aciona]
- POR QUÊ: [2 linhas — awareness alvo + evidência]
- MECANISMO/UMP QUE SUSTENTA: [1 linha]
- FORMATO(S) PROPOSTOS: [de formatos-criativos.yaml, por fit nicho×awareness ∩ liberados]
- MODO DE DOUTRINA: [VVN / arquétipo clássico — pela regra do CONFLITO 1]
- EIXOS DE VARIAÇÃO RECOMENDADOS: [EIX-XX + EIX-YY]
- ONE-LINE PITCH (<30s): [a ideia em 1 frase — NÃO é headline]
[repetir por ângulo]

## Códigos de Ângulo (tabela canônica da campanha)
| Código | Ângulo | Definição 1 linha | Awareness alvo | Emoção dominante | Formato(s) |
|--------|--------|-------------------|----------------|------------------|------------|

## Ângulos Fora da Rodada
| Ângulo | Motivo do descarte |
|--------|--------------------|

## Herança entre Rodadas (a partir da R02)
- Códigos mantidos: [lista] | Ângulos exauridos (diagnóstico Dante): [lista] | Novos: [lista]
```

## Critérios de Qualidade (auto-verificação antes de entregar)

- [ ] PASSO 0 feito: emoção dominante e abordagem (clique vs solução) no bloco de abertura
- [ ] Os 14 arquétipos avaliados nos 5 critérios (13 + Switch Sides; nenhum pulado)
- [ ] Em sofisticação 4-5: ao menos um ângulo Switch Sides / opção 3 avaliado
- [ ] ≥3 priorizados de famílias emocionais distintas, cada um com emoção dominante, awareness alvo, mecanismo, formato(s), eixos e evidência
- [ ] Awareness de todo priorizado ≤ awareness do destino
- [ ] Formato(s) de cada priorizado saem de `formatos-criativos.yaml` e ∈ formatos liberados (pergunta 5)
- [ ] Tabela "Códigos de Ângulo" completa (com colunas emoção dominante e formato), sem colisão, estável com rodadas anteriores
- [ ] Descartes registrados com motivo
- [ ] Modo de doutrina (VVN / arquétipo clássico) declarado por ângulo priorizado `[fonte: pipeline/data/precedencia-doutrinas.md CONFLITO 1]`
- [ ] Zero headline/hook escrito — one-line pitch é ideia, não copy
- [ ] Em re-execução (R3/DIVERSIFICAR): só ângulos NÃO testados entram como novos; exauridos marcados
