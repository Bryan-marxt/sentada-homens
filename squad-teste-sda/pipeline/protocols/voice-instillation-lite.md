# Protocolo: Voice Instillation LITE (Instilação de Voz para Scripts Falados)

> Propósito: Garantir que todo script de vídeo-ad SOE como a pessoa que vai gravar realmente fala — não como ChatGPT genérico.
> Aplicado em: Rita Radar (step-02-recon, junto da coleta de avatar-verbatim) — SOMENTE quando a condição de ativação for verdadeira
> Consumido por: Vitor Vídeo (step-07-scripts-video, antes de escrever qualquer script) e Vera Veredito (Teste do Espelho do `pipeline/protocols/filtro-autenticidade.md`)
> Output: `output/fundacao/voz-do-expert.md` (persistente entre rodadas)

---

## ⚡ CONDIÇÃO DE ATIVAÇÃO (verificar ANTES de qualquer coisa)

Este protocolo só se aplica quando a **pergunta 5 do diagnóstico** (CAPACIDADE DE PRODUÇÃO, em `output/fundacao/briefing-calibrado.md`) indicar que **uma pessoa REAL vai gravar**: expert em frente à câmera OU UGC creator contratado.

```
Pergunta 5 do diagnóstico diz que...          → Protocolo:
─────────────────────────────────────────────────────────────
Expert grava os vídeos                        → ATIVO (voz do expert)
UGC creator real grava                        → ATIVO (voz do creator)
Expert E UGC creators gravam                  → ATIVO (1 voz-do-expert.md por pessoa que grava)
Avatar IA narra os vídeos                     → NÃO APLICÁVEL
Campanha só de imagem (modo imagem_only)      → NÃO APLICÁVEL
Loja física sem rosto (retail-expose sem fala de pessoa identificável) → NÃO APLICÁVEL
```

**Quando NÃO APLICÁVEL:**
1. NENHUM `voz-do-expert.md` é criado. O pipeline segue direto do step-02 sem este protocolo.
2. Rita registra no `STATE.json`: `pipeline.gates_log += {gate: "voice-instillation-lite", resultado: "N/A", motivo: "ninguém real grava (avatar IA / só imagem)", timestamp}` (mesmo formato dos gates em `pipeline/protocols/gates.md`).
3. Vitor escreve scripts (para avatar IA) usando `pipeline/data/tone-of-voice.md` + vocabulário verbatim de `output/fundacao/avatar-verbatim.md` — a voz vem do PÚBLICO, não de uma pessoa.
4. O Teste do Espelho da Vera (filtro-autenticidade) opera no Modo B: comparação contra tone-of-voice.md + avatar-verbatim.md.
5. Sofia Estática NUNCA depende deste protocolo — ads de imagem não têm fala.

---

## Por Que Existe (e Por Que LITE)

A diferença entre um vídeo-ad que segura o viewer e um que grita "roteiro de IA" não é o hook — é a VOZ. O mesmo hook, na boca do expert com as palavras DELE, converte; com palavras de robô, o expert trava na gravação, soa decorado, e o viewer sente em 3 segundos.

A versão LITE existe porque script de anúncio tem 15 segundos a 4 minutos — não 40 minutos de VSL. Não precisamos de 10 dimensões de voz nem de 3 vídeos de 15min+. Precisamos das **4 dimensões que aparecem em fala curta**: vocabulário, ritmo, bordões e jeito de contar história. Coleta enxuta, output enxuto, aplicação direta no script.

---

## Materiais Obrigatórios (mínimo LITE)

| Material | Quantidade Mínima | Onde Buscar |
|----------|-------------------|-------------|
| **Vídeos falados da pessoa** | 2 amostras (≥10 min somados) | YouTube, Reels, TikTok, lives, stories |
| **Áudio/fala informal** | 1 amostra | áudio de WhatsApp, story falado, trecho de podcast |
| **Vídeos anteriores gravados por ela** (se UGC creator) | 2 anúncios já gravados | portfólio do creator, Ad Library |

Opcional (enriquece, não bloqueia): 1 amostra de texto escrito (caption, e-mail).

Se faltar material mínimo: Rita AVISA o Capitão, que alerta o comandante ANTES do step-07. Prosseguir sem o mínimo = scripts genéricos garantidos (ver heurística VI-L-002).

---

## O Que Extrair (4 Dimensões da Voz Falada)

### 1. Vocabulário
- 10-20 palavras/expressões que a pessoa usa CONSTANTEMENTE ao falar
- 5-10 palavras que ela NUNCA usaria (vocabulário proibido)
- Gírias, regionalismos e jargões do nicho que ela domina

### 2. Ritmo de Fala
- Frases curtas e diretas? Longas? Mistura?
- Onde ela pausa, acelera, repete para dar ênfase
- Como ela abre uma fala (direto ao ponto vs contextualiza) — crítico para o hook dos primeiros 3 segundos

### 3. Frases-Bordão (verbatim)
- 5-10 frases que ela repete, transcritas palavra por palavra
- Como começa explicações ("Olha só...", "Deixa eu te falar uma coisa...")
- Como fecha argumentos e como chama para ação

### 4. Jeito de Contar História
- Como ela abre uma história (resultado primeiro? contexto primeiro? conflito primeiro?)
- Usa dados ou casos pessoais como prova?
- Como neutraliza objeções falando (ironiza? confronta? acolhe?)
- Duração típica de uma história dela (importa para caber em 32-42s de reply video)

---

## Output: voz-do-expert.md

```markdown
# VOZ — [Nome do Expert ou UGC Creator]

## Status: ATIVO | Fonte: [links/materiais analisados, com duração]

## Vocabulário
- Usa sempre: [10-20 palavras/expressões]
- NUNCA usa: [5-10 palavras]
- Gírias/jargões: [lista]

## Ritmo de Fala
[2-4 linhas: padrão de frase, pausas, como abre uma fala]

## Frases-Bordão (verbatim)
1. "[citação real transcrita]"
2. "[citação real transcrita]"
... (mínimo 5)

## Jeito de Contar História
[Como abre, que prova usa, como fecha — com 1 exemplo transcrito de 50-100 palavras]

## Brief para Vitor Vídeo
- Use estas palavras: [lista]
- NUNCA use: [lista]
- Hook: abra como ela abre ([padrão observado])
- Bordões por script: 1 em scripts ≤60s; 2-3 em vídeo-ads de 1-4min
- Ao contar história no script, siga o padrão: [abertura → prova → fechamento dela]
```

---

## Como Vitor Vídeo Usa o voz-do-expert.md

Antes de escrever cada script falado da rodada:
1. Lê `output/fundacao/voz-do-expert.md` inteiro
2. Insere bordões verbatim onde soam naturais: 1 em scripts ≤60s (UGC, reply video, retail-expose); 2-3 em vídeo-ads de 1-4min
3. Adapta o ritmo do script ao ritmo de fala da pessoa (inclusive nos hooks alternativos do mesmo corpo)
4. Checklist: usei vocabulário dela? Evitei o vocabulário proibido dela E a blacklist de `pipeline/data/anti-ia-blacklist.yaml`?
5. Lê o script em voz alta — a pessoa conseguiria gravar isso sem tropeçar? Soa como ela?

---

## Heurísticas

**VI-L-001**: Condição ativa e sem `voz-do-expert.md` pronto? Vitor NÃO escreve script falado. Condição N/A? Pipeline segue sem este protocolo — não inventar voz de ninguém.
**VI-L-002**: Se faltar material mínimo, ALARME via Capitão — script falado sem voz instilada = expert travando na gravação e peça com cara de IA.
**VI-L-003**: Fazer UMA VEZ por pessoa que grava. O arquivo é persistente em `output/fundacao/` — reutilizar em todas as rodadas seguintes da campanha (refazer só se a pessoa que grava mudar).
**VI-L-004**: Todo bordão novo descoberto durante a campanha (inclusive em métricas: hooks vencedores com fala natural) → ADICIONAR ao voz-do-expert.md (memória crescente).
**VI-L-005**: Múltiplas pessoas gravam? 1 arquivo por pessoa (`voz-do-expert-[nome].md`) e cada script declara no cabeçalho PARA QUEM foi escrito.

---

*Voz instilada > script bem-estruturado. E se ninguém grava, siga em frente — não instile fantasmas.*
