# RAM Check — Auto-Adapter de Paralelismo

> **Quando usar**: ANTES de disparar (1) a Rita Radar no step-02 (recon em 5 frentes) e (2) a dupla Vitor+Sofia nos steps 07-08 (produção paralela do lote)
> **Quem executa**: Capitão (você, orquestrador)
> **Modo**: Silencioso — decide e reporta, NÃO pede confirmação ao comandante
> **Override do user**: Se ele digitar `/run turbo --force`, pular este check

## Por que existe

Dois pontos do pipeline disparam trabalho paralelo pesado:

1. **Step-02**: Rita tem capacidade de rodar as 5 frentes de recon simultâneas (avatar verbatim, ad libraries, mineração de comentários, awareness, destino do clique) — cada frente é um subagent com web_search/web_fetch.
2. **Steps 07-08**: Vitor (scripts-video) e Sofia (ads-imagem) produzem o lote em paralelo (`parallel_with` no `pipeline/pipeline.yaml`) — dois contextos grandes simultâneos.

Em Macs com RAM apertada, isso trava o computador inteiro — fan máximo, swap pesado, sistema lento. A solução: **detectar RAM livre antes de disparar e escolher o modo seguro automaticamente**.

## Fluxo de execução (sempre antes do step-02 e dos steps 07-08)

```
1. Rodar Bash command de detecção
2. Calcular RAM livre real em MB
3. Mapear pra modo seguro
4. Reportar ao comandante (1 linha)
5. Disparar com o paralelismo do modo
```

## Comando de detecção

Capitão DEVE rodar este comando via Bash tool ANTES de disparar:

```bash
# Detecta RAM livre real (free + inactive pages × 4KB / 1024 = MB)
vm_stat | awk '
  /Pages free/ { free=$3 }
  /Pages inactive/ { inactive=$3 }
  END { gsub(/\./, "", free); gsub(/\./, "", inactive); printf "%d", (free + inactive) * 4 / 1024 }
'
```

**Output**: número em MB (ex: `5234` = 5.2 GB livres).

Em sistemas Linux (caso algum tester use), fallback:

```bash
free -m | awk '/^Mem:/ {print $7}'  # MemAvailable
```

### Fallback universal: comando falhou? → modo SAFE e segue

Se **nenhum** dos comandos funcionar — Windows/PowerShell (sem `vm_stat` nem `free`), erro de execução, output vazio ou não-numérico — o Capitão **NÃO trava o pipeline**:

1. Assumir **modo 🛡️ SAFE** (o mais conservador que ainda entrega as 4 frentes + lote sequencial)
2. Reportar 1 linha e seguir normalmente:

```
🎖️ Capitão: não consegui medir a RAM neste sistema → assumindo modo 🛡️ SAFE por precaução. Disparando recon.
```

3. Logar em `STATE.json` com `"ram_livre_mb": null` e `"modo": "SAFE (fallback — detecção indisponível)"`
4. Pular os re-checks entre ondas (sem medição, não há o que re-checar) — manter SAFE do início ao fim da missão

> **Regra absoluta**: o ram-check é um otimizador, não um gate. Falha na detecção NUNCA é motivo para parar, pedir ajuda técnica ao comandante ou abortar a missão. Na dúvida, SAFE e adiante.

## Tabela de decisão

| RAM livre | Modo | Rita (step-02) | Vitor+Sofia (steps 07-08) | Tempo estimado |
|-----------|------|----------------|---------------------------|----------------|
| **≥ 8000 MB** (8 GB+) | 🚀 TURBO | 5 frentes paralelas | 07 e 08 em paralelo | Recon 10-14 min · Lote 25-35 min |
| **4000-7999 MB** (4-8 GB) | ⚡ REDUZIDO | 5 frentes em 2 ondas (3+2) | 07 e 08 em paralelo | Recon 15-20 min · Lote 25-35 min |
| **2000-3999 MB** (2-4 GB) | 🛡️ SAFE | 4 frentes em 2 ondas de 2 | SEQUENCIAL: 07 → 08 | Recon 18-25 min · Lote 40-55 min |
| **< 2000 MB** (< 2 GB) | 🐌 LINEAR | 3 frentes prioritárias, 1 a 1 | SEQUENCIAL: 07 → 08 | Recon 25-35 min · Lote 45-60 min |

> **Por que RAM livre e não total**: um Mac de 64GB com Chrome + IDE + VMs abertos pode ter só 3GB livres. Decisão dinâmica > capacidade nominal.

## Mapeamento das frentes da Rita por modo

### 🚀 TURBO (5 frentes paralelas)
1. Destino do Clique (caracterização — GA-01)
2. Avatar & Quotes Verbatim
3. Ad Libraries (Meta Ad Library / TikTok Creative Center)
4. Mineração de Comentários & Objeções
5. Awareness & Sofisticação

### ⚡ REDUZIDO (5 frentes em 2 ondas: 3+2)
- **Onda 1 (paralelo)**: Destino do Clique, Avatar Verbatim, Mineração de Comentários
- **Onda 2 (paralelo)**: Ad Libraries, Awareness & Sofisticação

### 🛡️ SAFE (4 frentes em 2 ondas de 2)
- **Onda 1 (paralelo)**: Destino do Clique, Avatar Verbatim
- **Onda 2 (paralelo)**: Mineração de Comentários, Ad Libraries
- (Awareness & Sofisticação é sintetizada a partir das outras 4)

### 🐌 LINEAR (3 frentes prioritárias, sequencial)
- Destino do Clique (prioridade 1 — sem ela o GA-01 trava o pipeline)
- Avatar Verbatim (prioridade 2 — matéria-prima do Gustavo)
- Mineração de Comentários (prioridade 3 — matéria dos reply videos)
- (Ad Libraries e Awareness são sintetizadas a partir das 3 + briefing)

## Regra dos steps 07-08 (dupla Vitor+Sofia)

- **TURBO/REDUZIDO**: dupla delegação com disparo paralelo (como desenhado no `pipeline/pipeline.yaml`).
- **SAFE/LINEAR**: dupla delegação, disparo SEQUENCIAL — Vitor completa o step-07 e descarta contexto ANTES da Sofia iniciar o step-08. O GA-03 só avalia após os DOIS terminarem (lote combinado), em qualquer modo.
- Modos `imagem_only`/`video_only`: só um autor produz — ram-check ainda roda (o lote de um autor sozinho também é pesado), mas a regra paralelo/sequencial não se aplica.
- Refazer o ram-check ENTRE o step-07 e o step-08 quando em modo sequencial: se a RAM subiu para a faixa REDUZIDO+, pode-se reportar e manter sequencial mesmo assim (troca de modo no meio do lote não vale o risco).

## Formato do relatório ao comandante

Após decidir, Capitão reporta UMA linha curta no chat:

```
🎖️ Capitão: RAM livre 5.2 GB → modo ⚡ REDUZIDO (Rita em 2 ondas 3+2, ~18 min). Disparando recon.
```

Variações por modo e por ponto do pipeline:

```
🎖️ Capitão: RAM livre 9.8 GB → modo 🚀 TURBO (5 frentes paralelas, ~12 min). Disparando Rita.
🎖️ Capitão: RAM livre 3.4 GB → modo 🛡️ SAFE (Vitor e Sofia em sequência, ~45 min). Iniciando pelo step-07.
🎖️ Capitão: RAM livre 1.6 GB ⚠️ → modo 🐌 LINEAR (3 frentes sequenciais, ~30 min). Disparando Rita.
                                 Sugestão: feche apps em background pra liberar RAM.
```

## Override manual (escape hatch)

Se o comandante quiser FORÇAR um modo específico, ele digita ANTES da missão:

| Comando do user | O que o Capitão faz |
|---|---|
| `/run` | Auto-detecta normalmente |
| `/run turbo --force` | Pula ram-check, força paralelismo máximo (pode travar) |
| `/run safe` | Pula ram-check, força 2 paralelas + 07-08 sequencial |
| `/run linear` | Pula ram-check, força tudo sequencial |

Capitão avisa quando override é usado:

```
🎖️ Capitão: override ativo (--force). Pulando ram-check. Disparando 5 frentes + lote paralelo.
            ⚠️ Em Mac com pouca RAM livre isso pode travar.
```

## Verificação contínua durante execução (REDUZIDO/SAFE)

Em modos com múltiplas ondas, Capitão DEVE refazer o ram-check ENTRE ondas:

```
Onda 1 (paralela) → Rita consolida → ram-check de novo → Onda 2 (paralela)
```

Se RAM livre cair pra < 1500 MB no meio, **abortar próxima onda** e completar com modo LINEAR:

```
🎖️ Capitão: RAM caiu pra 1.2 GB durante execução. Onda 2 abortada.
            Continuando frentes restantes em modo LINEAR.
```

## Limpeza pós-execução

Após a Rita consolidar os 3 outputs da fundação (`recon-criativos.md`, `avatar-verbatim.md`, `destino-do-clique.md`) — e após Vitor/Sofia consolidarem os lotes — Capitão DEVE:

1. Marcar os subagents como **finalizados** (descartar contexto)
2. Reportar ao comandante que pode prosseguir
3. Não manter referências dos subagents na memória da sessão atual

Instrução pro Claude Code: **"Tasks concluídas — descartar contexto dos subagents finalizados antes de prosseguir pro próximo step."**

## Anti-patterns (NÃO fazer)

❌ **Nunca** disparar Rita em paralelo SEM rodar ram-check antes
❌ **Nunca** disparar Vitor+Sofia em paralelo SEM rodar ram-check antes
❌ **Nunca** pedir aprovação ao comandante pro modo escolhido (auto-silencioso)
❌ **Nunca** rodar 5 frentes + lote paralelo em Mac com < 4 GB livres sem `--force`
❌ **Nunca** ignorar drop de RAM durante ondas (refazer check entre ondas)
❌ **Nunca** travar o pipeline porque a detecção de RAM falhou (fallback = SAFE e seguir)

## Always do

✅ **Sempre** rodar ram-check antes do step-02 e antes dos steps 07-08
✅ **Sempre** reportar 1 linha curta ao comandante com modo escolhido
✅ **Sempre** logar o modo usado em `STATE.json` pra auditoria
✅ **Sempre** descartar contexto dos subagents finalizados após consolidar

## Logging em STATE.json

Após escolher modo, Capitão atualiza `STATE.json` (dentro do objeto `pipeline`):

```json
"pipeline": {
  "current_step": "step-02-recon",
  "ram_check": {
    "ram_livre_mb": 5234,
    "modo": "REDUZIDO",
    "aplicado_em": "step-02 (Rita, 2 ondas 3+2)",
    "timestamp": "2026-07-02T15:45:00Z"
  }
}
```

No ram-check dos steps 07-08, `aplicado_em` registra a decisão paralelo/sequencial (ex.: `"steps 07-08 (Vitor+Sofia, sequencial)"`).
