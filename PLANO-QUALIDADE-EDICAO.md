# Plano: qualidade da edição sem refação (Igor, 02/12; escrito pelo Claude)

Objetivo: o criativo chegar ao Igor aprovável na 1ª entrega. Hoje a refação vem de ETAPAS ANTERIORES, não da edição em si.

## O que quebrou (evidência de 01 e 02/12)
1. **Ninguém viu a referência.** Dissecação, spy e formatos eram texto (estrutura "invisível" em 9 linhas); o editor planejou em cima do texto. AD001: 4 refações; só a 5ª parte do vídeo visto.
2. **Remendo em vez de reconstrução.** Cada reedição era "lista de ajustes" sobre a versão anterior, nunca "refaça a partir da referência". O V3 do AD001 trocou o formato por um inventado.
3. **Sem revisão independente.** A nota era autoavaliação da máquina; AD006 V3 saiu "horrível" sem ninguém ver. O Igor virou o revisor.
4. **Pedidos envenenados.** Tarefa nova copia o pedido antigo (com `refazer_formato`, `correcoes`, regras velhas) e a IA obedece o lixo. Regras contraditórias no tempo (Zumba x DanceGo, 2D por código x Veo).
5. **Montagem reinventada a cada vídeo.** Só existe composição Remotion de talking head; os outros formatos são PIL/ffmpeg improvisado, sem molde.
6. **Faltam ativos.** Banco de takes pequeno (a mesma senhora 3x), aprovação de minerados presa no Igor, Flow bloqueando com 3 gerações juntas, upload de quadros dando 404 em tarefa avulsa.
7. **Briefing aceita formato que não sabemos produzir** (boneca 2D, tela dividida) sem piloto aprovado.

## O plano (portões, em ordem)
1. **Ficha visual obrigatória da referência** (folhas 2 qps + LEIA-ME quadro a quadro) ANTES de copy, plano ou edição. Automatizar: todo spy mapeado e todo top anúncio da oferta gera a ficha (ffmpeg grátis + Sonnet). Backfill dos spies já mapeados.
2. **Receitas por formato** (receita = skill + kit de ativos + criativo ouro + molde de edição). Ouro hoje: **expert+aluna+takes (AD008)**. Cada formato novo só entra em volume depois de 1 piloto aprovado pelo Igor. Pausar formatos sem receita (2D de personagem, novela) até lá.
3. **Molde de edição pronto** (composição Remotion/JSON) para os 3 formatos ouro: montar = preencher, não reinventar.
4. **Cobertura de takes e personagens antes de editar**: minerar por tema em lote, Igor aprova em lote (30 min por semana), checklist de cobertura por remessa (variedade 40+, cenários).
5. **Portão de plano barato**: tabela referência x nosso + gancho de 8 a 12 s renderizado; revisor (outro modelo) aprova antes do H1 inteiro.
6. **Revisor automático independente** antes do Igor: abre as folhas do vídeo e da referência, checklist fixa (estilo igual, legenda/rosto, take literal, voz e nome, app, duração, ceia/prato), nota e defeitos com tempo; 1 a 2 rodadas de correção automática. Só vai ao Igor nota >= 8.
7. **Pedido limpo**: a tarefa de produção nasce de UM template (copy + referência + receita), nunca copia pedido antigo; instrução livre só como adendo curto. Auditoria única de regras vigentes (data, sem contradição) na skill.
8. **Métrica**: % aprovado na 1ª entrega e nº de refações por criativo; todo reprovado leva tag de motivo (alimenta as receitas). Meta 70% na 1ª.

## Ordem
- **Dia 1:** fichas visuais (backfill) + auditoria de regras + template de pedido + conserto do upload 404 + espaçamento de gerações no Flow.
- **Dia 2:** receita e molde do formato ouro (expert+aluna+takes) + cobertura de takes e aprovação em lote.
- **Dia 3:** revisor automático + portão de gancho, ligados na fila.
- **Dia 4 em diante:** esteira de ofertas exige visual na dissecação; pilotos dos outros formatos.

## Precisa do Igor
(a) 30 min por semana para aprovar takes em lote; (b) escolher os 3 formatos ouro e pausar o resto; (c) confirmar a régua (nota 8) e quem é o revisor final.
