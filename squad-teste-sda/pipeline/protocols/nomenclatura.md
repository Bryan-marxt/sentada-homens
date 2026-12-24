# Protocolo: Nomenclatura de Peças

> Propósito: Dar a cada peça um ID único e rastreável do script ao gerenciador de anúncios — sem ID, métrica não volta para o pipeline.
> Aplicado em: step-10 (Dante, enforcement via GA-07) e em toda referência a peças (matriz, plano, métricas, hook-bank).
> Princípio: "Peça sem ID é dinheiro sem extrato."

---

## Por Que Existe

Uma rodada tem 30-50+ peças. Na rodada seguinte, o comandante cola as métricas do gerenciador e o Dante precisa saber, para CADA linha: qual rodada, qual ângulo, qual formato, qual hook. Se o nome do anúncio no gerenciador não carregar essa informação, o diagnóstico kill/scale/iterate vira adivinhação — e o hook-bank nunca aprende qual hook venceu. O ID é o fio que liga produção → lançamento → métrica → aprendizado.

---

## O Padrão

```
R{rodada}-{angulo}-{formato}-{hook}
```

| Componente | Formato | Exemplo | Fonte do valor |
|------------|---------|---------|----------------|
| `R{rodada}` | `R` + 2 dígitos | `R01`, `R02` | `STATE.json` → `rodada_atual` |
| `{angulo}` | 3 letras maiúsculas | `CUR`, `VIO` | Tabela de códigos do `output/fundacao/mapa-de-angulos.md` (Helena) |
| `{formato}` | 3 letras maiúsculas | `UGC`, `IMG` | Tabela fixa de formatos (abaixo) |
| `{hook}` | `H` + 2 dígitos (3 a partir de 100) | `H07`, `H112` | Número do hook em `output/hook-bank.md` (Gustavo) |

Separador: hífen (`-`). Sem espaços, sem acentos, sem caracteres especiais — o ID precisa sobreviver a nome de arquivo, nome de anúncio no gerenciador e célula de CSV.

> **Arquétipo NÃO entra no ID.** O arquétipo (esqueleto/arquitetura modelada pelo Estêvão) é uma dimensão do eixo de teste `{ângulo × arquétipo × formato × hook}`, mas o ID permanece `R{rodada}-{angulo}-{formato}-{hook}` — 4 componentes, sem o arquétipo. A rastreabilidade do arquétipo se dá por uma **COLUNA `Arquétipo` da matriz de teste**, mapeada a cada ID. É por essa coluna que o Dante lê o arquétipo de cada peça no diagnóstico (kill/scale/iterate) e no Loop de Morte — nunca pelo ID.

---

## Códigos de Formato (tabela fixa)

| Código | Formato | Descrição | Autor |
|--------|---------|-----------|-------|
| `UGC` | UGC/selfie | Pessoa real (ou avatar IA) falando para a câmera, tom caseiro | Vitor |
| `RPL` | Reply video | Vídeo-resposta 32-42s com sticker de comentário/objeção | Vitor |
| `RTE` | Retail-expose | Vídeo 15s de exposição de preço de loja vs oferta própria | Vitor |
| `VAD` | Vídeo-ad | Vídeo 1-4 min modular (corpo fixo × N hooks) | Vitor |
| `SLS` | Slideshow | Vídeo de imagens + copy + música, script do copywriter | Vitor |
| `RCT` | Reaction Ad | Vídeo de reação com PiP — prova real em 60-70% do frame + legenda burnada, 5 ângulos | Vitor |
| `IMG` | Estática | Anúncio de imagem única (headline + primary text + arte) | Sofia |
| `CAR` | Carrossel | Sequência de 3-5 cards estáticos com arco narrativo | Sofia |

Esta tabela é FIXA. Formato novo só entra com atualização deste protocolo + do `pipeline/data/formatos-plataforma.yaml`.

---

## Regra do Código de Ângulo

O código de ângulo tem **3 letras maiúsculas, sem acento**, derivadas do nome do ângulo no `output/fundacao/mapa-de-angulos.md`:

1. **Derivação**: usar as 3 primeiras letras da palavra dominante do nome do ângulo (ex.: "Curiosidade sem promessa" → `CUR`; "Violar expectativas" → `VIO`; "Novidade" → `NOV`).
2. **Colisão**: se dois ângulos gerarem o mesmo código, o segundo troca a 3ª letra pela próxima consoante distintiva do nome (ex.: "Prova" → `PRV` e "Proibido" → `PRB`).
3. **Registro canônico**: Helena registra a tabela `código → ângulo` na seção "Códigos de Ângulo" do `mapa-de-angulos.md`. Essa tabela é a ÚNICA fonte válida dos códigos da campanha — Dante não inventa código no step-10.
4. **Estabilidade**: código atribuído não muda entre rodadas. `CUR` na R01 significa o mesmo ângulo na R05.

Exemplos de códigos típicos (ilustrativos — a tabela real é a da campanha):

| Código | Ângulo |
|--------|--------|
| `CUR` | Curiosidade sem promessa |
| `NOV` | Novidade |
| `VIO` | Violar expectativas |
| `HIS` | História pessoal com aspas |
| `NOT` | Posicionar como notícia |
| `AVI` | Aviso / mensagem urgente |
| `CON` | Controvérsia |
| `TRI` | Emoção social / tribal |

---

## Regra do Código de Hook

- `H` + número do hook em `output/hook-bank.md`, com 2 dígitos até 99 (`H01`-`H99`) e 3 dígitos a partir de 100 (`H100`, `H112`).
- A numeração do hook-bank é **persistente entre rodadas**: `H07` é o mesmo hook para sempre; hooks novos continuam a sequência, nunca reciclam número de hook descartado.
- Peça com hook não catalogado no hook-bank não recebe ID → não passa no GA-07. Hook novo criado durante a produção deve ser adicionado ao banco pelo Gustavo ANTES da nomeação.

---

## Variações e Pares

- **Par safe/intrigante (GA-03)**: a versão safe e a intrigante usam hooks DIFERENTES → IDs diferentes. O pareamento é registrado na coluna `PAR` da matriz de teste (ex.: `R01-CUR-UGC-H07` ↔ par `R01-CUR-UGC-H12`).
- **Sufixo `-V2`, `-V3` (duas acepções)**: usado quando o combo rodada+ângulo+formato+hook é idêntico e o ID colidiria. Sem sufixo = versão 1.
  - **Acepção A — Re-edição temporal**: novo corte/arte de um combo já testado, geralmente em rodada posterior (ex.: `R02-NOV-VAD-H41-V2` = 2ª edição do mesmo combo). Substitui/sucede a peça original.
  - **Acepção B — Variante simultânea**: mesma rodada, mesmo hook, variando SÓ a moldura/formato-de-entrega da peça (ex.: `R01-CUR-IMG-H28` e `R01-CUR-IMG-H28-V2` = mesmo hook nº 28, duas molduras diferentes, testadas lado a lado). Ambas coexistem na mesma rodada.
  - **Como distinguir**: se as versões estão na MESMA rodada e coexistem no teste → variante simultânea (B); se uma sucede a outra em rodada posterior → re-edição temporal (A). Em ambos os casos o `-V2` só entra quando os 4 componentes do ID são idênticos.
- **Registro na matriz de teste**: cada versão (base e `-V2`) é uma LINHA própria na matriz, com seu ID completo na coluna `ID`. Na variante simultânea (B), registre a diferença de moldura na coluna de observação/variável e, se pareadas, use a coluna `PAR` para vincular `R01-CUR-IMG-H28` ↔ `R01-CUR-IMG-H28-V2`.
- **Mesma peça em outra plataforma**: o ID NÃO muda — a plataforma é coluna da matriz e do plano de lançamento, não parte do ID.

---

## Exemplos Completos

| ID | Leitura |
|----|---------|
| `R01-CUR-UGC-H07` | Rodada 1, ângulo Curiosidade, UGC/selfie, hook nº 7 do banco |
| `R01-CUR-UGC-H12` | Par safe da peça acima (mesmo ângulo/formato, hook nº 12) |
| `R01-NOT-IMG-H23` | Rodada 1, ângulo Notícia, estática, hook nº 23 |
| `R01-HIS-CAR-H31` | Rodada 1, ângulo História pessoal, carrossel, hook nº 31 |
| `R02-NOV-VAD-H41-V2` | Rodada 2, ângulo Novidade, vídeo-ad modular, hook nº 41, 2ª edição (re-edição temporal) |
| `R01-CUR-IMG-H28` / `R01-CUR-IMG-H28-V2` | Mesmo hook nº 28, mesma rodada, duas molduras diferentes testadas lado a lado (variante simultânea) |
| `R03-VIO-RTE-H105` | Rodada 3, ângulo Violar expectativas, retail-expose, hook nº 105 |

---

## Onde o ID Aparece (obrigatório nos 5 lugares)

| Lugar | Como |
|-------|------|
| **Matriz de teste** (`output/rodada-NN/matriz-de-teste.md`) | Coluna `ID` de cada linha — chave primária da matriz |
| **Arquivo da peça** | Heading da peça nos lotes (`## R01-CUR-UGC-H07 — [título]` em `scripts-video.md` / `ads-imagem.md`) e nome de arquivo de qualquer asset exportado (`R01-CUR-UGC-H07.mp4`, `R01-NOT-IMG-H23.png`) |
| **Nome do anúncio no gerenciador** (Meta/TikTok/YouTube) | O nome do anúncio COMEÇA com o ID exato (pode ter sufixo livre depois: `R01-CUR-UGC-H07 \| teste-01`) — é isso que permite o parse do CSV na rodada N |
| **Leitura de métricas** (`pipeline/protocols/leitura-de-metricas.md`) | Coluna `ID` do template de coleta; Dante casa `Ad name` → ID no step-R1 |
| **Hook-bank e STATE** | `output/hook-bank.md` referencia os IDs em que cada hook rodou; `STATE.json` → `rodadas[].vencedores` lista IDs vencedores |

---

## Heurísticas

**NOM-001**: Sem ID, a peça não entra no plano de lançamento (GA-07). Sem exceção.
**NOM-002**: O ID nasce no step-10 (Dante), nunca no gerenciador — quem sobe o anúncio copia o ID pronto.
**NOM-003**: Nome de anúncio no gerenciador que não começa com ID válido fica FORA do diagnóstico da rodada N (aparece como "fora de nomenclatura" no relatório).
**NOM-004**: 1 ID = 1 peça = 1 linha de métrica. Duplicar campanha/adset no gerenciador mantém o mesmo ID de anúncio — a agregação é por ID.
**NOM-005**: A tabela de códigos de ângulo da Helena é lei; código fora da tabela reprova no GA-07 como colisão.

---

*O ID é o DNA da peça: rodada, ângulo, formato e hook em 15-16 caracteres.*
