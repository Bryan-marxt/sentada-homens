# Levantamento dos erros de 28/12 (Creative Lab / máquina 24h / editor)

Números do dia (sem ZEL): 95 tarefas da máquina. **10 morreram no meio** (derrubadas, "saída 143") e voltaram para a fila do zero.
9 terminaram sem fazer o pedido. No editor, 10 de 250 ações foram recusadas.

Status: **corrigido** = já está no ar. **Feito, falta confirmar** = está no ar, mas ainda não vi funcionando de verdade.
**Aberto** = ainda não corrigido.

---

## A. Erros meus (terminal) que geraram retrabalho

| # | Erro | Consequência | Correção definitiva | Status |
|---|---|---|---|---|
| A1 | Publiquei a skill no GitHub com tarefa rodando (18h31 e 19h02) | AD287 recomeçou do zero 2 vezes; AD350/351/352 e 3 prévias do ZEL voltaram para a fila | Regra no CLAUDE.md: antes de publicar a skill, confiro se há tarefa rodando e espero ou combino o horário com você. **Melhor ainda:** a máquina só trocar de versão entre tarefas (item B1) | Regra gravada; B1 aberto |
| A2 | Reedição feita como "refazer" (AD287 com outro avatar e voz gerada; AD317 com o avatar errado) | Duas rodadas jogadas fora | Regra no CLAUDE.md: reedição é cópia exata + só o que você apontou; confirmar o vídeo original antes | Corrigido (regra) |
| A3 | Mudei o pedido de tarefas que já estavam rodando (PIII, avatar do AD317) | A máquina não viu a mudança (ela lê o pedido só no começo) | Regra: correção vira tarefa nova | Corrigido (regra) |
| A4 | Criei cards de reedição à mão sem os campos que a automação procura | Editor não abria; "aprovar" não abria o render (AD317) | Gatilho da aprovação acha a tarefa por 3 caminhos; card sem tarefa vai para "erro" com aviso | Corrigido |
| A5 | Usei a mesma pasta de código que o agente do editor | Meu commit levou junto código dele pela metade | Cada agente trabalha numa pasta própria | Corrigido (prática) |
| A6 | Disse que a correção estava valendo antes de ela chegar na máquina/no site | Você testava e via o erro de antes | Só aviso depois de ver no ar (site carregando o arquivo novo, máquina respondendo com o código novo) | Prática |

## B. Máquina 24h

| # | Erro | Causa | Correção definitiva | Status |
|---|---|---|---|---|
| B1 | Tarefa derrubada no meio quando a skill atualiza (10 hoje) | O ciclo da máquina reinicia o que está rodando quando chega código novo | A máquina baixa a skill nova numa pasta à parte e só troca entre uma tarefa e outra; tarefa rodando termina com o código com que começou | **Aberto** |
| B2 | Tarefa travada sem sinal por 1 h (PIII do AD287) e outra esperando por ela | Tarefa A esperando tarefa B no mesmo card, sem prazo; tarefa sem "sinal de vida" | Tarefa manda sinal a cada minuto; sem sinal por 15 min = destravada sozinha; nada de tarefa esperando outra (vira um passo só) | **Aberto** |
| B3 | 7 tarefas pesadas ao mesmo tempo num computador de 2 núcleos | A fila pega tudo que chega (3 prévias automáticas do ZEL + 3 renders + AD287) | Limite de tarefas pesadas ao mesmo tempo (ex.: 2) e prioridade para o que você aprovou/pediu; automáticas (copy diária) só em horário livre | **Aberto** |
| B4 | Card mostrando etapa velha ("montando a prévia", 65%) por 40 min | A tarefa não atualiza o card na conferência final | Cada passo da tarefa atualiza o card (etapa + hora); a tela avisa "sem notícia há X min" | Parcial (tela já avisa) |
| B5 | Render final parado no lip sync (AD350/352/345) | Saldo da API do DreamFace acabou; o site recusa o conteúdo na moderação | Alerta de saldo baixo (DreamFace e ElevenLabs) antes de acabar, e o card mostra "parado: sem saldo no DreamFace" em vez de "erro" | **Aberto** (saldo recarregado) |
| B6 | AD343 parado por falta de caracteres no ElevenLabs (clone da Vanessa) | Conta sem saldo | Mesmo alerta do B5 | **Aberto** |
| B7 | Catálogo de takes da máquina parado (TK 411 repetido) | Cópia da skill sobrescrevia o catálogo | Número novo sai da planilha; catálogo sincroniza a cada minuto | Corrigido |
| B8 | Bipe do PIII ~13 dB abaixo da voz (inaudível) | Arquivo do bipe baixo e cópia velha na máquina | Bipe +10,6 dB, volume 0,85, cópia sempre atualizada | Corrigido |

## C. Reedição / cópia exata

| # | Erro | Causa | Correção definitiva | Status |
|---|---|---|---|---|
| C1 | **Legenda some quando você troca um take** (AD279 aula, AD287 TK 631) | Na cópia exata a legenda está queimada no vídeo; a máquina recria a legenda **dentro do clipe** do take. Take novo = sem legenda | A legenda passa a ser uma camada do editor, que aparece sozinha por cima de qualquer take, no estilo do original | **Aberto** (o TK 631 está na fila como remendo) |
| C2 | Flash das senhoras depois da aula; título "EXPL\*\*\*TA" mal coberto (AD279) | Take terminando 0,1 s antes; título recriado sem cobrir o original | Conferência quadro a quadro nas pontas de cada take e no título antes de entregar | Corrigido nesse AD; precisa virar passo da skill |
| C3 | Avatar parado/olhando pra cima/mexendo no celular (AD287) | A cópia exata herdou os trechos ruins do original | Verificação do avatar marcando os trechos ruins e cobrindo com take | Feito nessa prévia |
| C4 | Take antigo aparecendo 1 s depois da troca (AD279) | Editor gravava os tempos do corpo somando o hook (+6 s) | Corrigido no código | Corrigido |

## D. Editor "Ajustar os takes"

| # | Erro | Correção definitiva | Status |
|---|---|---|---|
| D1 | "A máquina não respondeu por este anúncio" → prévia preta | Pedido sempre entra na fila e espera até 75 s; a máquina pega cards novos em 10 s e atende cards em edição/fila | Feito, falta confirmar (site ok; máquina pegou o código das 19h02?) |
| D2 | PIII atrasado na prévia | Prévia ressincroniza a cada 0,1 s | Feito, falta confirmar |
| D3 | Troca/enquadramento recusados ("o roteiro mudou em outra aba") | Fila no editor + ajuste de um take passa com revisão velha | Feito, falta confirmar (precisa a máquina com o código novo) |
| D4 | "Escolha uma palavra (não pontuação)" ao arrastar | Ponta encaixa na palavra mais perto | Corrigido |
| D5 | Lentidão: abrir (8,6 s), takes (6 s), trocar hook (5,7 s), recorte | Cache no navegador, prévia na hora, hooks pré-montados, pedidos leves em paralelo | Feito, falta confirmar |
| D6 | Itens novos (caixinha, CTA, velocidade, avatar por hook, play no hover) | Feitos e revisados (11 erros da revisão corrigidos) | Feito, falta confirmar; **dependem da máquina pegar o código** |
| D7 | Take novo não aparecia em "Todos os takes" / numeração | Catálogo sincroniza com a planilha a cada minuto | Corrigido |

## E. Aprovação / cards

| # | Erro | Correção definitiva | Status |
|---|---|---|---|
| E1 | Aprovou e ficou em "esperando um PC" (AD317) | Gatilho vale para todo card; sem tarefa → "erro" com aviso | Corrigido e testado |
| E2 | Card saiu de "Prévia para aprovar" enquanto você assistia (AD287) | Foi a tarefa derrubada pelo A1/B1 sendo recolocada na fila | Some junto com B1 |
| E3 | Card ficou em "Prévia para aprovar" com a máquina já refazendo (AD279) | Tarefa de ajuste tem que mover o card para "editando" ao começar | **Aberto** |

---

## Proposta de ordem para corrigir de uma vez (eu faço numa janela sem tarefa rodando)

1. **B1 + B2 + B3**: máquina que não derruba tarefa ao atualizar, destrava sozinha e não pega 7 coisas ao mesmo tempo. É a raiz da maior parte do retrabalho de hoje.
2. **C1**: legenda como camada na cópia exata (acaba com "sumiu a legenda" em toda troca de take).
3. **Confirmar D1–D6** com a máquina no código novo, testando cada item num anúncio de verdade antes de te chamar.
4. **B5/B6 + B4 + E3**: alertas de saldo e card sempre mostrando o que a máquina está fazendo.
5. **C2**: conferência das pontas dos takes e dos títulos vira passo obrigatório da skill.
