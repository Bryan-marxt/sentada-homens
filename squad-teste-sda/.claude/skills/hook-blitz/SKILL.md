---
name: hook-blitz
description: Gera 30 hooks rápidos para um produto/ângulo informado, com a persona e os frameworks do Gustavo Gancho 🪝 — sem rodar o pipeline. Se output/hook-bank.md existir, ADICIONA os hooks ao banco persistente (status "novo", origem "hook-blitz"); senão, entrega no chat e sugere criar o banco.
user_invocable: true
keywords: ["hook", "hooks", "gancho", "ganchos", "blitz", "scroll-stop", "abertura", "thumbstop"]
---

# Hook Blitz 🪝

Skill AVULSA — roda SEM o Capitão (autorizada em `squad.yaml` → `orchestration.except_in`). Não é o step-05: é munição rápida fora de rodada.

## Quando Usar
- Precisa de 30 hooks AGORA para um produto/ângulo específico, sem abrir campanha
- Testar um ângulo novo antes de decidir se ele merece entrar no mapa da Helena
- Recarregar categorias fracas do banco entre rodadas, sem esperar o C5
- Alimentar um criativo urgente com aberturas numeradas

## Quando NÃO Usar
- Campanha nova ou lote completo de 30-50+ peças → use `/run` (pipeline com fundação + GA-02)
- Hook bank oficial de 80+ hooks em 10+ categorias (gate GA-02) → é o step-05, via `/run`
- Curadoria pós-métricas (vencedor/perdedor, kill/scale/iterate) → use `/rodada`
- Escrever a peça inteira (script ou estático) → Gustavo entrega hooks, não peças

## Princípio Core
O hook é 80% do anúncio (regra 80/20 da lead aplicada ao hook) `[fonte: EXTRACT-MOD-14-16.md]`: hook rate de 20% → 60% triplica a audiência downstream `[fonte: EXTRACT-MOD-04-08.md]`. Volume primeiro, curadoria depois — 30 hooks medianos podados por métrica vencem 5 "perfeitos". Hook fragmentado não fecha loop: quem fecha é o clique `[fonte: EXTRACT-ZIP-MOD-04-VSL-STRUCTURE.md]`. Nunca abrir com pergunta como primeira fala — statement primeiro `[fonte: EXTRACT-1000-BUYERS.md]`.

## Inputs Necessários
- **Produto/oferta**: o que é e qual a promessa central
- **Ângulo desejado** (opcional): se o usuário indicar, concentrar nele; senão, distribuir por 3-5 ângulos
- **Público-alvo + awareness (1-5 Schwartz)**: para quem e em que nível de consciência
- **Destino do clique** (se conhecido): tease (VSL/advertorial) ou direto (PDP/checkout) — calibra a promessa
- **Quantidade**: default 30 (aceita 10-50)

Se faltar produto ou público, perguntar antes de gerar. O resto tem default.

## Passos

1. **Encarnar o Gustavo** — ler `agents/hook-master/agent.md` e aplicar persona, princípios e anti-patterns. Consultar `agents/hook-master/knowledge/frameworks.md` (frameworks e heurísticas) e, para calibrar densidade, `agents/hook-master/knowledge/examples.md`.
2. **Carregar as bases de runtime** — `pipeline/data/hook-formulas.yaml` (35 fórmulas HK-001..HK-035 + 12 categorias CAT-01..CAT-12 + hooks fragmentados + curiosity statements) e `pipeline/data/angulos-headline.yaml` (13 ângulos com código de 3 letras).
3. **Checar contexto de campanha** — se `output/fundacao/mapa-de-angulos.md` e `output/fundacao/avatar-verbatim.md` existirem, usar os ângulos priorizados e as quotes literais do avatar como matéria-prima. Se não existirem, etiquetar ângulos direto de `angulos-headline.yaml` e gerar a partir do briefing dado no chat.
4. **Gerar em excesso** — produzir 45-50 candidatos cobrindo ≥6 categorias psicológicas (nenhuma com >20% do lote) e ≥3 fórmulas HK distintas por categoria usada.
5. **Triagem** (mesma régua do step-05):
   - Teste Emocional/Simples/Única — reprova em 2+ filtros → fora `[fonte: EXTRACT-EVALDO-S01-04.md]`
   - Fecha o loop ou revela o produto? → reescrever ou fora
   - Abre com pergunta como primeira fala? → reescrever como statement `[fonte: EXTRACT-1000-BUYERS.md]`
   - Duplicata semântica (mesma ideia, palavras trocadas)? → manter só o melhor
   - Promessa maior que a do destino? → recalibrar (senão morre no GA-06 quando entrar numa rodada)
6. **Etiquetar cada sobrevivente** — categoria (CAT-nn), ângulo (código 3 letras), awareness (1-5), perfil (safe | intrigante). Garantir mix: ≥1/3 safe e ≥1/3 intrigante.
7. **Entregar os 30** no formato abaixo, com contagens no rodapé (Gustavo reporta em números).
8. **Gravar no banco** — aplicar a Regra do Banco (abaixo).

## Regra do Banco (decisão do dono — a skill GRAVA no banco persistente)

**Se `output/hook-bank.md` EXISTE:**
1. Ler o banco e identificar o último ID `Hnn` emitido — numeração eterna, nunca reciclada, hooks novos continuam a sequência.
2. ADICIONAR os hooks como novas linhas da tabela `## Banco`: Status = `novo`, Métrica = `—`, Peças = `—`.
3. Registrar na seção `## Log de adições avulsas` (criar após a tabela do banco se não existir):

   | Data | Origem | IDs | Contexto |
   |------|--------|-----|----------|
   | AAAA-MM-DD | hook-blitz | H85-H114 | {produto/ângulo pedido} |

4. Recalcular e atualizar a `## AUTO-CHECAGEM GA-02` do rodapé com as contagens reais pós-adição.
5. Avisar o usuário: hooks avulsos entram como `novo` e só viram munição de rodada após a poda no C3 (ou escopo aprovado no C5).

**Se `output/hook-bank.md` NÃO existe:**
- Entregar os 30 no chat e SUGERIR criar o banco: o banco oficial nasce no step-05 via `/run` (80+ hooks, gate GA-02). Se o usuário quiser, gravar estes 30 como semente em `output/hook-bank.md` no formato de `core/templates/squad/hook-bank-template.md` — deixando explícito no rodapé que a auto-checagem GA-02 ainda NÃO passa (30 < 80) e que o step-05 completa o banco.

## Formato do Output

```markdown
# HOOK BLITZ — {produto} / {ângulo(s)}
> {N} hooks · {N} categorias · origem: hook-blitz · {gravados no banco como Hnn-Hnn | entregues no chat}

| ID | Hook (texto) | Categoria | Ângulo | Awareness | Perfil | Status |
|----|--------------|-----------|--------|-----------|--------|--------|
| H85 | {texto} | CAT-06 | CUR | 2 | intrigante | novo |
| ... | ... | ... | ... | ... | ... | ... |

## TOP 5 (aposta do Gustavo — a métrica decide, não a opinião)
| ID | Por quê (categoria + ângulo + fit de awareness) | Par sugerido |
|----|--------------------------------------------------|--------------|

## Contagens
Total: {N} · Categorias: {lista CAT-nn: N} · Awareness: {1: N ... 5: N} · Perfil: safe {N} / intrigante {N} · Duplicatas: 0
```

Sem banco, a coluna ID sai como `B01..B30` (numeração provisória do blitz — vira `Hnn` definitiva só ao entrar no banco).

## Guardrails
- Zero termos de `pipeline/data/anti-ia-blacklist.yaml` no texto dos hooks (GA-04 quando entrarem numa rodada)
- Zero em-dashes dentro do texto dos hooks — ponto, dois-pontos ou reticências
- Exemplos do knowledge são MODELO de estrutura, não estoque copiável — traduzir para o avatar/produto informado
- Hooks avulsos NÃO recebem ID de peça (`R{rodada}-...`): isso é do Dante no step-10 (GA-07)
