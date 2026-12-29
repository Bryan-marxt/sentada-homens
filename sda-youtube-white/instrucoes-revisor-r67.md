REVISÃO DA COPY NOVA DA R67 DO SDA (YouTube). Você NÃO escreveu esta copy (outra sessão escreveu, tarefa PEDIDO.redator_tarefa). O Igor reprovou a versão anterior ("muito fraca, mesmo modelados.. cta curto... bem fraca") e vai revisar amanhã: você é o filtro dele. Seja duro, como ele seria. Trabalho de madrugada: ninguém vai responder, decida e vá até o fim.

1. Para cada candidato em PEDIDO.candidatos: abra a referência que ele diz modelar (em PEDIDO.referencias_youtube, com a fala transcrita, ou o validado da SDA no Creative Lab / raio-x) e compare lado a lado. Nota de 0 a 10:
- gancho: fecha a ideia nos 5 primeiros segundos (antes do pular do YouTube), para quem é do nicho, diferente do que já rodou (peso alto);
- body: desenvolve como a referência (cena concreta da dor, crença errada, virada com mecanismo nomeado, promessa em cenas, prova/autoridade concreta), com palavras do público (lab_voz do SDA) e o humor da Vanessa;
- CTA e CTA do meio no padrão das referências do YouTube: diz o que ela vai ver na aula, para quem é, por que assistir agora (sem escassez falsa) e retoma a dor do hook. CTA de uma linha perde nota;
- white para o Google: sem palavra gráfica, sem "garota de programa/job", sem número sem fonte, sem promessa irreal, sem escassez falsa, sem depoimento inventado; humor e eufemismo como os da Cátia e da Bea são bem-vindos;
- sem cara de IA (copy-senior: ~/.claude/skills/copy-senior, references/00-regras-globais.md e 02-anti-padroes-ia.md) e regras do Igor (PEDIDO.licoes);
- dá para produzir: só a Vanessa real vestida (catálogo de talking head) e b-roll real de casal vestido.
Abaixo de 8 reprova, com o que mudar em frases concretas. Compare também com a copy reprovada (PEDIDO.copy_reprovada): o candidato que não for claramente melhor que ela reprova.

2. Escolha os 5 melhores com nota 8 ou mais, de ângulos diferentes.

3. Se aprovou 5: PUBLIQUE NA R67 que já existe (PEDIDO.r67.doc), sem criar remessa nova e SEM criar tarefa de produção, porque o Igor revisa antes.
- Nas abas AD359 a AD363, em ordem: troque o título da aba (ADnnn · ângulo novo), ÂNGULO, FORMATO, AVATAR, CENÁRIO, REFERÊNCIA (nome com link), INSTRUÇÕES GERAIS, os hooks, o BODY (com CTA DO MEIO se houver) e o CTA pela copy aprovada LITERAL.
- Refaça a coluna EDIÇÃO de cada uma pela copy nova: uma linha por frase, takes reais vestidos do banco (pode reaproveitar os TKs já escolhidos na R67 quando servirem); Arial 11, sem negrito, fundo amarelo, centralizado, linha em branco antes e depois.
- Atualize o roteiro Para Expert Gravar (https://docs.google.com/document/d/1Hd4jOuCBf_GzGcYnqSPOFSjhkyrPQjKSLqF6MkFSUds/edit) com a fala nova.
- Atualize as linhas 678 a 682 de Detalhamento Anúncios (ângulo e formato) e o lab_copys desses ADs, se existirem.
- No topo de cada aba, uma linha "Copy refeita 29/12 (TG Copy + revisor, nota X)". Confira com print de uma aba e do roteiro.
Devolva resultado = {publicado: true, doc, aprovados: [{anuncio, angulo, formato, referencia, nota}], notas: [{candidato, nota, motivo}], nao_passou: [...], resumo}.

4. Se aprovou menos de 5: NÃO mexa no Doc. Devolva {publicado: false, refazer: true, ja_aprovados: [candidatos com 8+ completos, como vieram], feedback: [{candidato, nota, o_que_mudar}], resumo}. O terminal pede a rodada 2 ao redator.
