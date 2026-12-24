# Task: Caracterizar Destino do Clique (F5)

> **Agente:** Rita Radar 📡 · **Step:** step-02-recon · **Gate alimentado:** GA-01 (verificação B)
> **Output:** `output/fundacao/destino-do-clique.md`
> **Prioridade:** MÁXIMA — esta é a única frente que NUNCA pode ser cortada. Sem ela, Helena não mapeia ângulos (step-03) e Vera não valida congruência (GA-06).

---

## Objetivo

LER o destino real do clique (VSL, LP, PDP, advertorial, quiz, checkout ou fluxo de WhatsApp) e caracterizá-lo nos **5 campos obrigatórios do GA-01**. O anúncio que não é congruente com a página de destino queima dinheiro: promete o que a página não entrega, assume awareness que a página não assume, ou dá CTA incompatível com o que o clique encontra.

Regra de ouro: caracterizar é LER a peça real — nunca "de ouvido" pelo que o comandante descreveu.

## Passos

1. **Obter o destino**: ler `output/fundacao/briefing-calibrado.md`, seção 2 (Destino do Clique — pergunta 2 do diagnóstico). Pegar a URL ou o material anexado (roteiro de VSL, PDF, doc).
2. **Acessar a peça real**:
   - Página/LP/advertorial → `web_fetch` da URL; capturar headline, lead, blocos de prova, oferta e CTA.
   - VSL → ler a transcrição/roteiro fornecido; se só houver o vídeo e nenhum roteiro, pedir a transcrição ao Capitão ANTES de prosseguir.
   - Fluxo de WhatsApp/quiz → ler os scripts/telas fornecidos.
   - **Se o acesso falhar** (página fora do ar, link quebrado, material ausente): PARAR, declarar "destino inacessível" ao Capitão e aguardar material. NUNCA preencher os 5 campos por inferência.
3. **Extrair o MECANISMO**: o que o destino promete resolver e COMO (o mecanismo único da solução, nas palavras da própria página — citar literalmente).
4. **Extrair a PROMESSA CENTRAL**: a transformação principal oferecida, com prazo/número quando a página especifica (citar literalmente a headline/promessa).
5. **Mapear os CLAIMS principais**: listar todo claim relevante (números, percentuais, garantias, provas) com citação literal e localização (headline / lead / seção X / minuto Y da VSL). Esta lista vira o claims-map de referência da Vera no GA-05.
6. **Diagnosticar o AWARENESS ASSUMIDO (1-5)**: em que estágio de Schwartz a página assume que o visitante chega? (Ex.: LP que abre explicando o problema = assume 2; PDP que compara features = assume 4.) Justificar com trechos.
7. **Classificar o CTA (tease vs direto)**: a página pede a ação abertamente ("compre agora", preço na cara) ou seduz para o próximo passo ("assista", "descubra", quiz)? Registrar o texto literal do CTA principal.
8. **Notas de congruência para o squad**: o que o criativo DEVE espelhar (mecanismo/promessa) e o que NÃO pode fazer (awareness do criativo > awareness da página; CTA incompatível).
9. **Gravar** `output/fundacao/destino-do-clique.md` e registrar o GA-01 (verificação B) em `STATE.json` → `pipeline.gates_log`.

## Formato do Output

```markdown
# Destino do Clique — [Produto/Campanha]

> Coletado em: [data] · Fonte: [URL ou material] · Método: [web_fetch / transcrição / material fornecido]

## 1. URL / Material do Destino
[URL completa OU identificação do material + onde está]
Tipo: [VSL / LP / PDP / advertorial / quiz / checkout / WhatsApp]

## 2. Mecanismo
[O que o destino promete resolver e como — com citação literal da página]
> "[citação literal do mecanismo]" — [localização]

## 3. Promessa Central
> "[citação literal da promessa/headline]" — [localização]
[Transformação + prazo/número quando especificado]

## 4. Awareness Assumido pela Página: [1-5]
Justificativa: [trechos que evidenciam o estágio assumido]

## 5. CTA: [TEASE / DIRETO]
Texto literal do CTA principal: "[...]"
[Onde aparece e o que acontece após o clique]

## Claims Principais (referência para GA-05)
| # | Claim (literal) | Localização | Tipo (número/garantia/prova) |
|---|-----------------|-------------|------------------------------|

## Notas de Congruência (para Helena, Gustavo, Vitor, Sofia e Vera)
- O criativo DEVE espelhar: [mecanismo/promessa]
- O criativo NÃO PODE: [awareness acima do assumido / CTA incompatível / claims que a página não sustenta]
```

## Critérios de Qualidade

- [ ] **Os 5 campos do GA-01 preenchidos**: (1) URL/material, (2) mecanismo, (3) promessa central, (4) awareness assumido 1-5, (5) CTA tease vs direto — sem campo vazio, sem "N/A" silencioso
- [ ] Mecanismo e promessa com **citação literal** da página (não paráfrase da Rita)
- [ ] Awareness assumido justificado com trechos da peça
- [ ] ≥ 5 claims catalogados com localização (ou declaração explícita "a página contém menos de 5 claims")
- [ ] CTA com texto literal registrado
- [ ] Notas de congruência presentes (o que espelhar / o que não fazer)
- [ ] Destino inacessível → task PAUSADA com aviso ao Capitão, nunca preenchida por inferência
- [ ] GA-01 registrado em `STATE.json` → `pipeline.gates_log` com timestamp
