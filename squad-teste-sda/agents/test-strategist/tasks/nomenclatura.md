---
task: "Aplicar Nomenclatura (ID único por peça)"
order: 2
step: step-10-matriz-e-lancamento
gate: GA-07
input: |
  - protocolo: pipeline/protocols/nomenclatura.md (padrão + regras NOM-001..005)
  - state: STATE.json → rodada_atual (componente R{rodada})
  - mapa-de-angulos: output/fundacao/mapa-de-angulos.md → seção "Códigos de Ângulo" (Helena)
  - hook-bank: output/hook-bank.md → numeração persistente dos hooks (Gustavo)
  - lote: output/rodada-NN/scripts-video.md + output/rodada-NN/ads-imagem.md
output: |
  - ids: ID único por peça, aplicado na matriz de teste e propagado aos 5 lugares obrigatórios
---

# Aplicar Nomenclatura (ID único por peça)

O ID é o DNA da peça: rodada, ângulo, formato e hook em ~17 caracteres. É o fio que liga
produção → lançamento → métrica → aprendizado. Esta task executa o protocolo
`pipeline/protocols/nomenclatura.md` — o Dante aplica, não inventa.

## O Padrão (resumo do protocolo)

```
R{rodada}-{angulo}-{formato}-{hook}
```

| Componente | Fonte do valor | Exemplo |
|------------|----------------|---------|
| `R{rodada}` | `STATE.json` → `rodada_atual`, 2 dígitos | `R01` |
| `{angulo}` | Tabela "Códigos de Ângulo" do `mapa-de-angulos.md` — ÚNICA fonte válida | `CUR`, `MED` |
| `{formato}` | Tabela FIXA do protocolo: UGC, RPL, RTE, VAD, SLS, IMG, CAR | `UGC`, `IMG` |
| `{hook}` | Número do hook em `output/hook-bank.md` (H+2 dígitos; 3 a partir de 100) | `H07`, `H112` |

Sufixos: re-edição do mesmo combo = `-V2`, `-V3`. Plataforma NUNCA entra no ID (é coluna da
matriz). Separador: hífen. Sem espaços, acentos ou caracteres especiais.

## De-para: formato fino (`formatos-criativos.yaml`) → código do ID [padrao-de-mercado]

| Formato fino (taxonomia) | Código do ID |
|--------------------------|--------------|
| de-frente-pra-camera, receitinha, hack-do-corpo, receita-estranha, normal | `UGC` |
| reaction-ads | `RTE` |
| podcast, cortes-de-podcast, cinematografico, estranho, wiki-how, ia, depoimento-doutora, winki-row | `VAD` |
| tela-branca | `SLS` |
| estáticos | `IMG` |
| carrossel | `CAR` |

Regra default: vídeo sem mapeamento explícito → `VAD`. Registrar o formato fino na coluna
`Formato` da matriz (o ID carrega o macro-código, a matriz carrega o fino).

## Process

1. **Ler `rodada_atual` do STATE.json** → componente `R{NN}`.
2. **Carregar a tabela de códigos de ângulo da Helena** (`mapa-de-angulos.md`, seção "Códigos de
   Ângulo"). Dante NÃO deriva código novo — código fora da tabela reprova no GA-07 (NOM-005).
   Ângulo sem código → devolver à Helena antes de prosseguir.
3. **Mapear o formato de cada peça** pela tabela fixa (autor ajuda a inferir: Vitor → UGC/RPL/
   RTE/VAD/SLS; Sofia → IMG/CAR).
4. **Casar o hook de cada peça com o número no hook-bank**:
   - Hook não catalogado → devolver ao Gustavo para catalogar ANTES da nomeação (a numeração é
     dele e é persistente; nunca reciclar número de hook descartado).
5. **Compor e validar cada ID**:
   - Único no lote (1 ID = 1 peça = 1 linha de métrica — NOM-004).
   - Colisão de combo (mesmo rodada+ângulo+formato+hook para peças diferentes) = erro de
     composição do lote → resolver com o autor (provavelmente é re-edição → sufixo `-V2`).
6. **Propagar o ID aos 5 lugares obrigatórios** (seção "Onde o ID Aparece" do protocolo):
   1. Coluna `ID` da matriz de teste (chave primária);
   2. Heading da peça nos lotes (`## R01-CUR-UGC-H07 — [título]`) — solicitar ajuste a
      Vitor/Sofia se os headings não estiverem nomeados;
   3. Instrução no plano de lançamento: nome do anúncio no gerenciador COMEÇA com o ID exato
      (sufixo livre permitido: `R01-CUR-UGC-H07 | teste-01`) — é o que permite o parse do CSV;
   4. Template de coleta de métricas (coluna `ID`);
   5. Referências no hook-bank e no STATE (`rodadas[].vencedores` lista IDs).
7. **Emitir o veredicto GA-07**: PASS somente com 100% das peças aprovadas nomeadas.

## Heurísticas do Protocolo (lei)

- **NOM-001**: Sem ID, a peça não entra no plano de lançamento. Sem exceção.
- **NOM-002**: O ID nasce no step-10 (Dante), nunca no gerenciador.
- **NOM-003**: Nome de anúncio que não começa com ID válido fica FORA do diagnóstico da rodada N.
- **NOM-004**: 1 ID = 1 peça = 1 linha de métrica; agregação por ID.
- **NOM-005**: A tabela de códigos de ângulo da Helena é lei.

## Quality Checklist

- [ ] Todo ID usa código de ângulo existente na tabela da Helena
- [ ] Todo ID usa código de formato da tabela fixa do protocolo
- [ ] Todo hook referenciado existe no hook-bank (nenhum hook "fantasma")
- [ ] Zero IDs duplicados no lote; re-edições com sufixo `-V2`/`-V3`
- [ ] Nenhum ID contém plataforma, espaço, acento ou caractere especial
- [ ] Instrução de nomeação no gerenciador incluída no plano de lançamento
