# Task: Prompts de Imagem (da direção visual ao prompt pronto)

> **Agente**: Sofia Estática 🖼️ (`agents/static-creator`)
> **Usada dentro de**: `tasks/ads-imagem.md` (passo 5) — e avulsa, quando o comandante pede prompt para uma arte específica
> **Biblioteca de patterns**: `knowledge/prompts.md` — Parte B (IMG-PAT-01 a 06)

---

## Objetivo

Converter a DIREÇÃO VISUAL de uma peça (pt-BR, 2-4 frases) em um PROMPT DE GERAÇÃO DE IMAGEM pronto para Midjourney/Flux/geradores equivalentes — completo o suficiente para que qualquer pessoa gere a arte sem fazer nenhuma pergunta, e seguro o suficiente para passar no GA-05 sem FIX.

## Princípio

**Prompt sem direção de arte é loteria.** O gerador não sabe o que é "uma imagem boa para esse anúncio" — ele só executa o que está escrito. Tudo que não for especificado será decidido aleatoriamente pelo modelo, e o default de todo gerador é stock photo. Por isso o prompt SEMPRE preenche os 9 campos da estrutura, mesmo quando parecem óbvios.

## Estrutura obrigatória (9 campos)

| # | Campo | O que define | Erro se omitido |
|---|-------|--------------|-----------------|
| 1 | **Cena** | Onde e o quê está acontecendo (contexto real de uso/problema) | Fundo genérico de estúdio |
| 2 | **Sujeito** | Quem/o quê domina o frame — avatar do brief (idade, corpo, contexto REAIS) ou produto/objeto | Modelo de stock aspiracional |
| 3 | **Composição** | Posição do sujeito (terço esquerdo/direito — nunca central), espaço negativo para texto, ângulo de câmera | Sujeito centralizado = bloqueio mental |
| 4 | **Luz** | Direção e qualidade (janela lateral, luz de celular, amanhecer) — luz conta história e hora do dia | Luz de estúdio = cara de anúncio |
| 5 | **Emoção** | O que o viewer deve SENTIR em 1 palavra (frustração honesta, alívio, urgência, descoberta) | Rosto neutro de banco de imagem |
| 6 | **Estilo** | Estética nomeada (amateur smartphone photo, editorial product photography, photojournalism, news-photo grade) | Estilo "IA genérica" |
| 7 | **Texto na imagem** | Se houver: o texto exato (≤9 palavras), posição (safe zone) e que entra em EDIÇÃO, nunca no gerador | Texto gibberish gerado |
| 8 | **Negative prompt** | O que NÃO pode aparecer: universal + específicos do pattern + proibições de compliance | Mãos deformadas, logos, before/after acidental |
| 9 | **Aspect ratio** | Master (4:5 ou 9:16 ou 1:1) + derivações, conforme `pipeline/data/formatos-plataforma.yaml` | Corte errado por placement |

## Processo

1. **Ler a direção visual** da peça e identificar o pattern-mãe na biblioteca (`knowledge/prompts.md` Parte B):
   - Produto em contexto → IMG-PAT-01
   - Avatar em cena real/selfie → IMG-PAT-02
   - Frame de notícia/editorial → IMG-PAT-03
   - Nós vs eles / testamos N → IMG-PAT-04
   - Resultado em nicho sensível (peso/estética/saúde) → IMG-PAT-05
   - Card de carrossel → IMG-PAT-06 (com um dos anteriores como estilo-mãe)
2. **Preencher os placeholders** do pattern com os dados da peça: avatar do brief, props que contam a história, emoção do ângulo.
3. **Escrever em inglês** (geradores performam melhor); a direção visual permanece em pt-BR no arquivo da peça.
4. **Montar o negative prompt**: universal (`deformed hands, extra fingers, distorted face, watermark, brand logos, gibberish text, low resolution, oversaturated`) + específicos do pattern + itens do checklist de compliance abaixo que se aplicam ao nicho/plataforma.
5. **Definir texto overlay como camada de edição**: o prompt reserva o ESPAÇO (espaço negativo, faixa de manchete), o texto entra depois em ferramenta de edição. Nunca pedir texto legível ao gerador.
6. **Anotar aspect ratio** do master + derivações.
7. **Rodar o checklist anti-compliance** (abaixo). Qualquer item reprovado → reescrever a direção visual, não só o prompt.

## Checklist anti-compliance NA IMAGEM (rodar em 100% dos prompts)

Fonte das regras: `pipeline/data/compliance-claims.yaml` (a Vera valida no GA-05; este checklist é a autocorreção da Sofia).

- [ ] **Zero before/after de corpo** — sem tela dividida de corpo, sem comparação corporal lado a lado (proibido em Meta para peso/estética; regra do squad: zero before/after em qualquer formato e plataforma)
- [ ] **Zero autopercepção negativa** — sem zoom depreciativo em gordura, flacidez, acne, rugas em close humilhante
- [ ] **Zero atributo pessoal implícito no visual** — a imagem não pode "apontar o dedo" (ex.: close de glicosímetro com olhar acusatório = "você tem diabetes")
- [ ] **Zero balança com número / fita métrica no corpo** — resultado mostrado por comportamento (roupa, rotina, prato), nunca por medição corporal
- [ ] **Zero UI fake** — sem botão desenhado na arte, notificação falsa, barra de player fake, print de interface simulada
- [ ] **Zero marca de terceiros** — sem logos de outras empresas, sem marca Meta/TikTok/Google como endosso
- [ ] **Frame editorial sem fraude** — advertorial-style pode PARECER matéria, mas não simula veículo de imprensa real (sem logo de jornal existente); rótulo de anúncio da plataforma permanece
- [ ] **Autoridade visual com lastro** — jaleco/consultório/laboratório só quando existe autoridade real citada com credencial no claims-map (visual de médico sem médico = false authority)
- [ ] **Escassez visual verdadeira** — sem "últimas unidades" cenográfico se o claim de escassez não tem suporte real
- [ ] **Modo conservador** (se ativado na pergunta 8 do diagnóstico) — padrões arriscados viram proibidos: revisar a lista extra do `compliance-claims.yaml`

## Teste final de qualidade do prompt

Antes de colar o prompt na peça, responder SIM às três perguntas:

1. **Teste da terceirização**: outra pessoa, sem contexto nenhum, geraria uma imagem aprovável só com este prompt?
2. **Teste do stock**: se eu remover o nome do nicho, a imagem descrita ainda seria específica desta peça? (Se serve para qualquer anúncio, é stock — reescrever.)
3. **Teste do gate**: a Vera encontraria algo neste prompt para marcar FIX no GA-05? (Se sim, corrigir agora — devolver lote custa a rodada.)

## Output

O prompt final entra no campo **PROMPT DE IMAGEM** da peça em `output/rodada-NN/ads-imagem.md` (formato em `tasks/ads-imagem.md`). Quando executada avulsa, entregar: pattern usado, prompt completo, negative prompt, aspect ratio e o resultado do checklist anti-compliance.
