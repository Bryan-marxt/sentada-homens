---
task: "Compliance Check por Plataforma × Nicho (GA-05)"
order: 2
input: |
  - pecas: peças vivas após a Bateria 1 (anti-IA) do review de lote
  - compliance-claims: pipeline/data/compliance-claims.yaml (regras por plataforma × nicho + modo conservador)
  - playbook-saude: pipeline/data/playbook-saude.md (nicho saúde/suplemento — equilíbrio poder-de-venda × claim seguro e provas aceitáveis; consultar quando o nicho for saúde)
  - claims-map: output/fundacao/brief-de-criativos.md (fonte de cada claim numérico)
  - state: STATE.json (campanha.plataformas, nicho do briefing, modo_conservador)
output: |
  - resultado por peça: LIMPA / FIX (ids das regras + correção) / KILL (id + justificativa)
  - insumo da coluna GA-05 e do critério 10 no review-vera.md
  - hits agregados por id de regra para o gates_log
---

# Compliance Check por Plataforma × Nicho (GA-05)

Segunda bateria do review de lote. Verifica claims, padrões arriscados e disclaimers de CADA peça contra
`pipeline/data/compliance-claims.yaml` na combinação plataforma × nicho da campanha. Compliance protege a
CONTA do comandante, não só a peça — anúncio bloqueado em nicho sensível é padrão de queda de conta.

## Process

1. **Carregar contexto**: `STATE.json` → `campanha.plataformas` (meta / tiktok / google_youtube) e nicho do briefing (saude / financas_renda / beleza / relacionamento / geral — nicho fora da lista usa `geral` + `regras_universais`).
2. **Verificar modo conservador**: pergunta 8 do diagnóstico (nicho sensível? histórico de bloqueio?) → `STATE.json → modo_conservador`. Se `true`: regras CONS-01..CONS-10 SOMADAS às demais; toda peça marcada `[CONSERVADOR]` no relatório.
3. **Por peça — extrair TODOS os claims**: falados, escritos (headline, primary text, texto na arte), on-screen E visuais implícitos (before/after em imagem é claim mesmo sem texto; print de faturamento é claim de renda).
4. **Cruzar com o claims-map** (`brief-de-criativos.md`): todo claim numérico/estatística/promessa de resultado precisa de fonte registrada. Claim sem fonte = **bloqueante (UNI-001)** — anotar o claim textualmente.
5. **Varrer `claims_proibidos`** na ordem: `regras_universais` (UNI-*) → plataforma(s) da campanha (META-* / TT-* / GY-*) → nicho (SAU-* / FIN-* / BEL-* / REL-* / GER-*). Qualquer hit: registrar o ID e o trecho.
6. **Checagem específica Meta** (se meta ∈ plataformas): atributos pessoais (META-P01 — "você" + condição), before/after (META-P02), promessa com prazo (META-P03), funcionalidade enganosa (META-P04) — inclusive no VISUAL da peça.
7. **Varrer `padroes_arriscados`**: hit exige (a) justificativa registrada e (b) versão safe pareada no lote (UNI-010). No modo conservador: padrão arriscado → FIX obrigatório; 2+ padrões arriscados na mesma peça → KILL (CONS-08).
8. **Verificar `disclaimers_obrigatorios`** do nicho: ausência → FIX automático de 1 linha, citando o id (ex.: SAU-D01) e ONDE inserir (texto on-screen no vídeo; legenda/descrição na imagem). No modo conservador: disclaimer em 100% das peças (CONS-06).
9. **Emitir resultado por peça**:
   - **LIMPA** — zero proibidos, arriscados justificados+pareados, disclaimers presentes, claims com fonte.
   - **FIX** — violação removível: citar id + trecho + substituição segura (usar `substituicoes_seguras` do yaml quando existir). Claim sem fonte: "Rita busca fonte no recon; sem fonte, o claim é CORTADO da peça."
   - **KILL** — claim proibido que É o conceito central da peça (removê-lo mata a peça).
10. **Agregar para o gates_log**: hits por id de regra (ex.: `2× SAU-D01, 1× META-A01`), nº de peças LIMPA/FIX/KILL. GA-05 PASS = 100% das peças livres de proibidos, disclaimers presentes e claims rastreáveis.

## Veto Automático (GA-05 — sem exceção, sem segunda opinião)

| Situação | Resultado |
|----------|-----------|
| Claim proibido presente (qualquer *-P*) | Peça NUNCA recebe APPROVE → FIX se removível, KILL se central |
| Claim numérico sem fonte no claims-map (UNI-001) | FIX — fonte via Rita ou claim cortado |
| Testemunho fake/IA sem rótulo (UNI-003) | FIX (rotular) ou substituir por prova real |
| Autoridade sem credencial verificável (UNI-005) | FIX — nome + título + instituição, ou remove |
| Disclaimer obrigatório ausente | FIX automático de 1 linha |
| Peça intrigante sem par safe (UNI-010) | FIX — o par é criado antes do APPROVE |
| Modo conservador: 2+ padrões arriscados na peça (CONS-08) | KILL |

Compliance não tem "segunda opinião" por argumento do autor: id de regra citado = mudança obrigatória.
Divergência sobre INTERPRETAÇÃO de regra → escalar ao Capitão (nunca liberar por conta própria).

## Output Format (por peça — alimenta o review-vera.md)

```markdown
### {ID da peça} — GA-05: {LIMPA | FIX | KILL} {[CONSERVADOR] se ativo}
- Claims extraídos: {n} ({falados}/{escritos}/{on-screen}/{visuais})
- Claims sem fonte: {lista textual ou "nenhum"}
- Proibidos: {id + trecho, ou "zero"}
- Arriscados: {id + trecho + par safe: {ID do par} + justificativa, ou "zero"}
- Disclaimers: {presentes / FIX: inserir {id} em {onde}}
- Correção (se FIX): "{trecho}" → "{substituição segura}" {[id da regra]}
```

## Output Example

```markdown
### R01-DOR-IMG-03 — GA-05: FIX
- Claims extraídos: 3 (0 falados / 2 escritos / 0 on-screen / 1 visual)
- Claims sem fonte: "milhares de mulheres" (UNI-004 — sem documentação no claims-map)
- Proibidos: zero
- Arriscados: META-A01 — "Você sente que sua energia sumiu depois dos 40?" (2ª pessoa + condição); par safe: ausente
- Disclaimers: FIX — inserir SAU-D01 na legenda (há claim de eficácia)
- Correção: "Você sente que sua energia sumiu..." → "Muita mulher passa dos 40 e sente a energia
  sumir às 15h..." [META-A01, mitigação em 3ª pessoa]; cortar "milhares" ou documentar fonte [UNI-004];
  acrescentar "Resultados variam." [SAU-D01]
```

## Quality Criteria

- [ ] Plataformas e nicho carregados do STATE.json/briefing (não assumidos)
- [ ] Modo conservador verificado e, se ativo, CONS-01..10 aplicadas em 100% das peças
- [ ] Claims visuais implícitos extraídos (before/after, prints, comparações de corpo)
- [ ] Todo hit cita o ID da regra + trecho exato
- [ ] Toda correção de FIX oferece substituição segura concreta
- [ ] Hits agregados por id de regra entregues para o gates_log
- [ ] Critério de passagem aplicado: GA-05 PASS somente com 100% das peças limpas de proibidos, disclaimers presentes e claims rastreáveis

## Veto Conditions

1. Peça avaliada sem extrair os claims visuais (só texto)
2. Violação reportada sem ID de regra
3. Padrão arriscado liberado sem justificativa + par safe (ou sem FIX, no modo conservador)
4. Claim sem fonte "liberado porque é pequeno" — UNI-001 não tem tamanho mínimo
5. Modo conservador ignorado com a flag ativa no STATE.json
