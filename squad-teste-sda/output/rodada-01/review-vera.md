# REVIEW VERA — Rodada 01 · Sequência da Afrodite (SDA)

## Metadados
- Lote: 30 peças (20 vídeos = 5 corpos × 4 hooks + 10 estáticos = 5 IMG + 5 CAR) | Ciclo: 1
- Plataforma × nicho: META × relacionamento/sexualidade feminina (adulto) | Modo conservador: **SIM** (STATE.json
  `modo_conservador: true`) → CONS-01..10 aplicadas em 100% das peças; toda peça marcada [CONSERVADOR]
- Data: 24/12/2026 | Revisora: Vera Veredito 🛡️ (independente; não escreveu nenhuma peça)
- Réguas abertas: gates.md, anti-ia-blacklist.yaml, filtro-autenticidade.md, compliance-claims.yaml,
  quality-criteria-ads.md, makepeace-killer-e-falhas.md, precedencia-doutrinas.md, frameworks.md §7-A/7-B,
  destino-do-clique.md, blueprints-arquitetura.md, mapa-de-angulos.md, avatar-verbatim.md, recon-criativos.md
- Regras do dono por cima do squad: copy modelada de validados do mesmo nicho; concreto aparece real; Veo/Nano Banana
  sem texto; **nota < 8 não vai para produção**; revisão não reescreve, aponta o FIX exato.

## Pré-check
- **Matriz do C2 (GA-03): OK.** 30 peças, 5 ângulos, 4 hooks por corpo, todo intrigante com par declarado.
- **IDs: OK com ressalva.** As 30 têm ID no padrão, sem colisão. Mas **POD** (4 peças MAE) e **DEM** (4 peças MOB)
  não existem na tabela fixa de `nomenclatura.md` (UGC, RPL, RTE, VAD, SLS, RCT, IMG, CAR) nem nos formatos liberados
  do briefing. FIX de metadado para o Dante antes do GA-07: renomear para `VAD` (ou o Capitão atualiza o protocolo).
- **Claims-map ausente:** `output/fundacao/brief-de-criativos.md` não existe. O GA-05 item 1 ("todo claim tem fonte no
  claims-map") não pode ser verificado. Usei a tabela de claims do `destino-do-clique.md` como mapa provisório. Tudo o
  que não está lá vira [VERIFICAR] para a Rita.
- **Modo declarado:** os vídeos herdam VVN das peças-mãe. Os estáticos não declaram modo → FIX de metadado (Sofia).
- **STATE.json desatualizado:** mostra `step-06-aprovar-hooks / WAITING_APPROVAL` e só C1 e C2 em
  `checkpoints_approved`. O lote existe, então o C3 foi aprovado sem registro. O Capitão precisa conciliar.
  Não editei o STATE: o bloco `gates_log` pronto está no fim deste arquivo.

---

## Tabela por Peça

Legenda dos gates: GA-04/05/06 = PASS | FIX | KILL · GA-09 = PASS | FLAG | FIX (estático: falta obrigatório) ·
GA-10 = PASS | PASS* (urgência fraca, só "hoje") | FIX. Rubrica C1..C10 conforme quality-criteria-ads.md
(C5 = nota do lote, 7). A média vale como nota 0-10 da peça. **A média é consultiva**, porque o GA-04 falhou no
lote (ver Bloco de Lote).

| ID | GA-04 | GA-05 | GA-06 | GA-09 | GA-10 | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 | C9 | C10 | Média | Verdict | Observação (1 linha) |
|----|-------|-------|-------|-------|-------|----|----|----|----|----|----|----|----|----|-----|-------|---------|----------------------|
| R01-CIE-VAD-H01 | FIX | KILL | PASS | PASS | PASS* | 8 | 7 | 7 | 6 | 7 | 6 | 5 | 7 | 8 | 3 | 6.4 | **KILL** | CONS-08: intrigante (CONS-05) + 2ª pessoa+problema "você fica achando que o problema é você" (META-A01) + REL-P01 |
| R01-CIE-VAD-H04 | FIX | KILL | PASS | PASS | PASS* | 7 | 7 | 7 | 7 | 7 | 6 | 5 | 7 | 8 | 2 | 6.3 | **KILL** | CONS-08: intrigante + META-A01 + REL-A01 ("você fica vigiando quem curte a foto dele"); reabre o ângulo saturado Instagram/rival |
| R01-CIE-VAD-H12 | FIX | KILL | FIX | PASS | PASS* | 6 | 6 | 4 | 6 | 7 | 6 | 5 | 5 | 8 | 2 | 5.5 | **KILL** | CONS-08: tela de matéria falsa (META-A03) + intrigante; "Pesquisadores chamam" (CONS-10); "Coolidge" no segundo 0 não para awareness 2-3 |
| R01-CIE-VAD-H15 | FIX | FIX | PASS | PASS | PASS* | 6 | 7 | 7 | 7 | 7 | 6 | 5 | 7 | 8 | 4 | 6.4 | **FIX** | corpo C1 (tríade, "Pesquisadores", Coolidge sem fonte) + "ouvi isso" sem referente |
| R01-MAE-POD-H18 | PASS | FIX | PASS | PASS | PASS* | 7 | 7 | 8 | 8 | 7 | 6 | 8 | 6 | 8 | 3 | 6.8 | **FIX** | corpo C2: depoimento encenado sem rótulo (UNI-003) + "na mesma semana" (REL-P03/CONS-02) + Jô sem fonte arquivada |
| R01-MAE-POD-H23 | PASS | FIX | PASS | PASS | PASS* | 8 | 7 | 8 | 8 | 7 | 6 | 8 | 6 | 8 | 3 | 6.9 | **FIX** | melhor hook do MAE (3ª pessoa, paradoxo limpo); só o corpo C2 segura |
| R01-MAE-POD-H24 | PASS | FIX | PASS | PASS | PASS* | 6 | 7 | 8 | 9 | 7 | 7 | 8 | 6 | 8 | 3 | 6.9 | **FIX** | relato da aluna real na boca de avatar (UNI-003 agravado) + corpo C2 |
| R01-MAE-POD-H29 | PASS | FIX | PASS | PASS | PASS* | 7 | 7 | 8 | 8 | 7 | 6 | 8 | 6 | 8 | 3 | 6.8 | **FIX** | hook limpo ("Eu, não."), corpo C2 |
| R01-CON-VAD-H36 | FIX | KILL | PASS | PASS | PASS | 8 | 7 | 8 | 7 | 7 | 6 | 5 | 7 | 8 | 2 | 6.5 | **KILL** | CONS-08 no corpo C3 (META-A01 + REL-A01) + hook acusatório "Pare de puxar DR" |
| R01-CON-VAD-H37 | FIX | KILL | PASS | PASS | PASS | 7 | 7 | 8 | 7 | 7 | 6 | 5 | 7 | 8 | 2 | 6.4 | **KILL** | CONS-08 corpo C3 + "o seu casamento" (REL-P01, estado civil) |
| R01-CON-VAD-H44 | FIX | KILL | PASS | PASS | PASS | 7 | 7 | 8 | 7 | 7 | 6 | 5 | 7 | 8 | 2 | 6.4 | **KILL** | morre pelo corpo C3; o hook é o mais limpo do CON e volta no corpo novo |
| R01-CON-VAD-H47 | FIX | KILL | PASS | PASS | PASS | 7 | 7 | 8 | 7 | 7 | 6 | 5 | 7 | 8 | 2 | 6.4 | **KILL** | CONS-08 corpo C3 + hook presume e acusa ("a conversa que você está ensaiando") |
| R01-MOB-DEM-H55 | PASS | KILL | FIX | FLAG | FIX | 8 | 6 | 4 | 7 | 7 | 7 | 8 | 5 | 5 | 2 | 5.9 | **KILL** | CONS-08: intrigante + "Você não é ruim por cima" (META-A01); corpo promete o que a aula grátis não mostra; sem prova; sem urgência |
| R01-MOB-DEM-H56 | PASS | KILL | FIX | FLAG | FIX | 7 | 6 | 4 | 7 | 7 | 7 | 8 | 5 | 5 | 2 | 5.8 | **KILL** | CONS-08: intrigante + "Você cansa em dois minutos" (META-A01) + mesmos furos do C4 |
| R01-MOB-DEM-H59 | FIX | FIX | FIX | FLAG | FIX | 4 | 5 | 4 | 5 | 7 | 4 | 5 | 5 | 5 | 4 | 4.8 | **KILL** | média < 5: hook sem tema nos 3 s + pergunta-eco "Nunca fez academia? Melhor." + "outra coisa" genérico |
| R01-MOB-DEM-H69 | FIX | KILL | FIX | FLAG | FIX | 6 | 6 | 4 | 7 | 7 | 3 | 5 | 3 | 5 | 1 | 4.7 | **KILL** | caso de resultado sem fonte em take de mulher real minerada (UNI-001/UNI-009) + "Não é milagre. É técnica." |
| R01-REP-VAD-H72 | PASS | KILL | PASS | FLAG | PASS* | 7 | 7 | 8 | 6 | 7 | 6 | 8 | 8 | 8 | 2 | 6.7 | **KILL** | CONS-08: intrigante + "Se você já faz tudo…" (META-A01 literal) |
| R01-REP-VAD-H73 | PASS | KILL | PASS | FLAG | PASS* | 8 | 7 | 8 | 6 | 7 | 6 | 8 | 8 | 8 | 2 | 6.8 | **KILL** | CONS-08: intrigante + "Você é boa de cama… ele nem lembra" (META-A01 + REL-P01) |
| R01-REP-VAD-H74 | PASS | FIX | PASS | FLAG | PASS* | 6 | 7 | 8 | 6 | 7 | 5 | 8 | 8 | 8 | 4 | 6.7 | **FIX** | "Isso aqui" sem objeto nos 2 s; corpo C5 (prazo "no dia seguinte", sem credencial) |
| R01-REP-VAD-H76 | PASS | FIX | PASS | FLAG | PASS* | 8 | 7 | 8 | 7 | 7 | 7 | 8 | 8 | 8 | 4 | 7.2 | **FIX** | melhor peça do lote; só o corpo C5 e o disclaimer seguram |
| R01-CIE-IMG-H05 | PASS | FIX | PASS | FIX | FIX | 7 | 6 | 6 | 6 | 7 | 4 | 8 | 7 | 7 | 3 | 6.1 | **FIX** | "Ele esfriou?" (REL-P01); "a ciência tem nome" sem dizer o nome (CONS-10 + curiosidade inflada); sem mecanismo nomeado |
| R01-CIE-CAR-H08 | PASS | FIX | PASS | FIX | FIX | 6 | 6 | 7 | 7 | 7 | 5 | 8 | 6 | 6 | 4 | 6.2 | **FIX** | card 4 sem nome do mecanismo nem credencial; "Você já tentou tudo isso" (META-A01); objetos por IA |
| R01-MAE-IMG-H34 | PASS | FIX | PASS | FIX | FIX | 7 | 6 | 7 | 8 | 7 | 5 | 8 | 7 | 6 | 4 | 6.5 | **FIX** | "Chega de implorar atenção em casa" (META-A01/REL-P01); sem Sequência nomeada; sem urgência |
| R01-MAE-CAR-H20 | PASS | KILL | PASS | FIX | FIX | 6 | 5 | 6 | 7 | 7 | 4 | 8 | 4 | 5 | 2 | 5.4 | **KILL** | o conceito é um depoimento em 1ª pessoa encenado (UNI-003 central); card 5 põe "a aula que me fez voltar a ser mulher" na boca da Vanessa |
| R01-CON-IMG-H51 | PASS | KILL | PASS | FIX | FIX | 7 | 7 | 7 | 6 | 7 | 5 | 8 | 6 | 7 | 2 | 6.2 | **KILL** | CONS-08: "Antes de puxar mais uma DR" (REL-A01) + "Você já explicou, chorou, pediu" (META-A01); balão de WhatsApp |
| R01-CON-CAR-H39 | PASS | FIX | PASS | FIX | FIX | 7 | 6 | 7 | 7 | 7 | 6 | 8 | 6 | 6 | 5 | 6.5 | **FIX** | o inimigo é o conselho, não a leitora (bom); falta o nome do mecanismo no card 4 e "sexóloga" na Vanessa |
| R01-MOB-IMG-H63 | FIX | FIX | FIX | FLAG | FIX | 6 | 5 | 4 | 6 | 7 | 6 | 5 | 5 | 6 | 4 | 5.4 | **FIX** | "Se você trava…" (META-A01); "mostra como destravar" não está na aula grátis; binária; demonstração por IA |
| R01-MOB-CAR-H65 | FIX | FIX | PASS | FIX | FIX | 6 | 5 | 6 | 6 | 7 | 5 | 5 | 6 | 5 | 6 | 5.7 | **FIX** | "Não é força. É ângulo.": binária, e "ângulo" contradiz o mecanismo (pêndulo); sem nome; sem urgência |
| R01-REP-IMG-H81 | FIX | FIX | PASS | FLAG | FIX | 6 | 6 | 8 | 6 | 7 | 5 | 5 | 8 | 5 | 5 | 6.1 | **FIX** | "Não é mais técnica. É a técnica certa, na hora certa." (binária + genérico); sem urgência; sem credencial em texto |
| R01-REP-CAR-H98 | PASS | FIX | PASS | FLAG | FIX | 7 | 7 | 8 | 6 | 7 | 6 | 8 | 6 | 5 | 5 | 6.5 | **FIX** | "começo, meio e fim" literal da VSL (bom); sem urgência; "a Vanessa" sem título; lençol e relógio por IA |

**Contagem: 0 APPROVE · 15 FIX · 15 KILL. Nota média do lote 6,2** (vídeos 6,3 · estáticos 6,1). Maior nota:
R01-REP-VAD-H76 (7,2). **Nenhuma peça chega a 8** (regra do dono para produção).

---

## FIX por ID (1 linha cada; + em TODAS: disclaimer REL-D01 via CONS-06)

Disclaimer de lote, obrigatório nas 30 (CONS-06): texto on-screen na cena do CTA (vídeo) e última linha do primary text
(estático): **"Conteúdo educativo para adultas. Não substitui acompanhamento terapêutico."**

| ID | FIX exato (autor) |
|----|-------------------|
| R01-CIE-VAD-H15 | Corrigir C1 (abaixo) + 0:03 trocar "ouvi isso de muito homem" por "ouvi de muito homem que não é cansaço" e "há quinze anos" por "há mais de quinze anos" (literal da VSL) — Vitor |
| R01-MAE-POD-H18 | Corrigir C2 (abaixo); o hook fica — Vitor |
| R01-MAE-POD-H23 | Corrigir C2; o hook fica — Vitor |
| R01-MAE-POD-H24 | Corrigir C2 + on-screen 0:00-0:04 "Relato real de aluna, dramatizado" (as palavras são do depoimento real) com o print arquivado no claims-map — Vitor/Rita |
| R01-MAE-POD-H29 | Corrigir C2; o hook fica — Vitor |
| R01-REP-VAD-H74 | Corrigir C5 + on-screen 0:00 dar objeto ao "isso aqui": "a ordem que as revistas não ensinam" — Vitor |
| R01-REP-VAD-H76 | Corrigir C5; o hook fica intacto — Vitor |
| R01-CIE-IMG-H05 | Arte: "Ele esfriou? Isso tem nome." → "Quando o marido esfria, isso tem nome."; primary text em 3ª pessoa, dizendo o nome ("a sexologia chama de habituação"), nomeando a Sequência da Afrodite e fechando com "assiste hoje" — Sofia |
| R01-CIE-CAR-H08 | Primary: "Você já tentou tudo isso" → "Muita mulher tenta tudo isso"; card 4: "Nada disso quebra a habituação. A Sequência da Afrodite quebra. Aula gratuita da sexóloga Vanessa de Oliveira, hoje"; cards 1-3 com foto real do banco, não Nano Banana — Sofia |
| R01-MAE-IMG-H34 | Headline "Chega de implorar atenção em casa" → "Quando a rotina apaga a mulher"; primary nomeia a Sequência da Afrodite + "assiste hoje" — Sofia |
| R01-CON-CAR-H39 | Card 4: "O que funciona é outra coisa" → "O que funciona é a Sequência da Afrodite → aula gratuita, hoje"; "A Vanessa" → "A sexóloga Vanessa de Oliveira"; fotos reais — Sofia |
| R01-MOB-IMG-H63 | Primary: "Se você trava quando fica por cima" → "Muita mulher trava por cima, e é o quadril"; "mostra como destravar" → "mostra o pêndulo"; headline sem binária ("O quadril que trava por cima"); foto REAL de mobilidade (dá para fotografar) — Sofia |
| R01-MOB-CAR-H65 | Headline → "A mulher que não cansa tem quadril solto"; card 2 "Ângulo ✓" → "Pêndulo ✓"; card 3 "Vanessa de Oliveira, sexóloga: eu mostro o pêndulo na aula gratuita, hoje"; halteres e tapete em foto real — Sofia |
| R01-REP-IMG-H81 | Primary: "Não é mais técnica. É a técnica certa, na hora certa." → "Mais técnica não resolve. A Sequência da Afrodite tem ordem, e é a ordem que ele lembra."; + "Vanessa de Oliveira, sexóloga" + "assiste hoje" — Sofia |
| R01-REP-CAR-H98 | "a Vanessa" → "a sexóloga Vanessa de Oliveira"; card 4 com "assiste hoje"; lençol e relógio em foto real (são objetos) — Sofia |

### FIXes de corpo (valem para todas as peças do corpo)
- **C1 · CIE (H01, H04, H12, H15) — Vitor**
  - 0:08 "E não é falta de amor. Não é o seu corpo. Não é a sua idade." → "E não é falta de amor." Corta a tríade [CHATGPT],
    o "seu corpo / sua idade" (META-A01/CONS-01; idade é atributo pessoal META-P01). A invalidação continua em 0:24.
  - 0:12 "Pesquisadores chamam de efeito Coolidge: o cérebro do homem vai desligando o que ele já conhece." →
    "Na sexologia isso tem nome: habituação. O cérebro do homem vai desligando o que se repete sempre igual."
    (CONS-10: autoridade anônima sai; ver o parecer sobre o Coolidge abaixo).
  - 0:24 "Isso mexe na cabeça dele, não no que desligou." → cortar [BOTECO]. A frase contradiz 0:18 ("o cérebro dele
    parou de prestar atenção"): se o problema está no cérebro, "mexer na cabeça" deveria resolver.
  - 0:08: lower third "Vanessa de Oliveira · sexóloga" (credencial para o público frio).
- **C2 · MAE (H18, H23, H24, H29) — Vitor**
  - 0:36-0:42 "Na mesma semana ele chegou mais cedo…" → cortar a linha inteira. É resultado afetivo com prazo
    (REL-P03, CONS-02) dito por personagem inventada (UNI-003).
  - On-screen fixo, vídeo inteiro, fora da faixa de legenda: "Cena dramatizada" (UNI-003).
  - 0:16 "a sexóloga que foi no Jô" → "a sexóloga Vanessa de Oliveira" até a Rita arquivar o trecho do programa no
    claims-map (CONS-09: claim sem fonte primária é cortado).
- **C3 · CON (H36, H37, H44, H47): KILL, reposição abaixo.**
- **C4 · MOB (H55, H56, H59, H69): KILL, reposição abaixo.**
- **C5 · REP (H72, H73, H74, H76) — Vitor**
  - 0:22 "Ele pensa em você no meio do trabalho e te procura no dia seguinte." → só "É isso que grava você na mente
    dele." A outra parte promete o comportamento dele com prazo (REL-P02/REL-P03/CONS-02). É literal do AD075, mas o
    modo conservador corta.
  - 0:00-0:03: lower third "Vanessa de Oliveira · sexóloga há mais de 15 anos" (falta o invariante 4 de prova no
    corpo; o AD075 roda com público quente que já conhece a Vanessa, o público frio não conhece).

## KILLs (com reposição do slot)
| ID | Por que é estrutural | Reposição do slot |
|----|----------------------|-------------------|
| R01-CIE-VAD-H01 | 2 padrões arriscados (UNI-010 intrigante em R01 + META-A01) → CONS-08; e "não enjoou… o cérebro acostumou" é jogo de palavras (acostumar = enjoar) | Hook safe em 3ª pessoa no C1 corrigido: "Marido que esfria não enjoou da mulher. O cérebro dele acostumou, e isso tem nome." A versão em 2ª pessoa fica para a R02 |
| R01-CIE-VAD-H04 | CONS-08 (intrigante + META-A01 + REL-A01); reabre "Instagram dele / rival", saturados na SDA (DIVERSIFICAR) | Hook do banco do CIE em 3ª pessoa, sem rival nem vigilância |
| R01-CIE-VAD-H12 | A "notícia" é uma tela de matéria falsa: promete editorial e entrega VSL de venda (META-A03; vizinho do META-P04). Sem a tela, o conceito acaba | Sem tela de matéria: Vanessa em estúdio, "Na sexologia isso tem nome", no C1 corrigido |
| R01-CON-VAD-H36 / H37 / H44 / H47 | O corpo C3 acusa a leitora em 2ª pessoa: "Você quer que ele te procure… você tenta…" (META-A01) + "Quanto mais você corre atrás, mais ele se afasta" (REL-A01) = 2 arriscados → CONS-08 nos 4. Também falha no anti-IA ("Não é joguinho. É como o desejo dele funciona."; "Não depende de corpo, de idade, nem de experiência.") | Vitor reescreve o C3 em 3ª pessoa, com **o conselho** como inimigo (como faz o R01-CON-CAR-H39), e confere "quinhentos quilômetros" no print (sem o print, vira "seis meses depois, ele voltou"). Hooks de volta: H44 como está; H37 → "O conselho que mais afasta marido: 'conversa com ele'."; H36 → "Toda DR ensina o cérebro dele que estar junto dá trabalho."; H47 → "A conversa ensaiada antes de dormir é a que mais afasta." |
| R01-MOB-DEM-H55 / H56 | CONS-08 (intrigante + META-A01 no hook e no corpo). No corpo C4: GA-06 ("eu ensino a destravar… mostro tudo na aula gratuita", mas a aula grátis mostra as sentadas e o pêndulo, e a mobilidade está no pacote pago), sem prova (invariante 4) e sem urgência (essencial 3) | O C4 volta com: 3ª pessoa ("faz a mulher usar coxa e joelho… ela desiste"); "na aula gratuita eu mostro o pêndulo"; 1 linha de credencial + print de depoimento; "assiste hoje"; takes com modelo contratada ou banco licenciado. Hooks: "Mulher que trava por cima não é ruim nisso. É o quadril." / "Quem cansa em dois minutos por cima não tem perna fraca." |
| R01-MOB-DEM-H59 | Média 4,8 < 5. Nos primeiros 3 s não se sabe do que é o anúncio | Hook novo do banco com o tema (quadril/cansaço) dito nos 3 s |
| R01-MOB-DEM-H69 | Média 4,7. O conceito é um caso de resultado sem fonte ("40 anos, dois filhos, joelho ruim, e mesmo assim sem cansar por cima") sobre o take de uma mulher real, o que atribui desempenho sexual a uma pessoa identificável (UNI-001, UNI-009, direito de imagem) | Só volta com aluna real, print e autorização; se não houver, morre |
| R01-REP-VAD-H72 / H73 | CONS-08: intrigante + "Se você já faz…" / "Você é boa de cama… ele nem lembra" (META-A01, REL-P01) | 3ª pessoa no C5 corrigido: "Quem já faz tudo que as revistas ensinam é justamente quem ele esquece." / "Boa de cama não é o mesmo que inesquecível." |
| R01-MAE-CAR-H20 | O arco inteiro é um depoimento em 1ª pessoa encenado (UNI-003 central). O narrador é ambíguo: no card 5 a Vanessa diz "a aula que me fez voltar a ser mulher". Os rótulos estão trocados (boletos = "Casa ✓", roupa dobrada = "Conta ✓") | Carrossel em 3ª pessoa ("Ela cuidava de tudo…"); card 5 com a Vanessa como quem ensina + Sequência nomeada; ou print real de aluna |
| R01-CON-IMG-H51 | CONS-08: "Antes de puxar mais uma DR" (REL-A01) + "Você já explicou, chorou, pediu. Ele ouviu e continuou igual." (META-A01). O balão de WhatsApp imita a interface de um produto da Meta (risco META-P05/P04) | Mesma arte em 3ª pessoa ("Mulher que explica, chora e pede, e ele continua igual"), balão genérico sem a identidade do WhatsApp, Sequência nomeada. Manter a urgência "antes da próxima DR", que é a única urgência boa entre os estáticos |

---

## Os pontos que o comandante pediu

### (a) Efeito Coolidge no CIE: é real? Como citar sem inventar?
- **É real, mas não diz o que a copy precisa.** O efeito Coolidge é um achado da pesquisa de comportamento sexual
  **animal** (o estudo clássico é com ratos; há relatos em outros mamíferos de criação): o macho saciado volta a ter
  interesse sexual quando entra **uma fêmea nova**. O nome vem de uma anedota, provavelmente apócrifa, sobre o
  presidente Calvin Coolidge. Em humanos o que existe é evidência indireta: estudos de **habituação** da excitação
  sexual a estímulos repetidos, que se recupera com estímulo novo.
- **O furo:** a versão literal do Coolidge diz "o desejo volta com outra parceira". Isso é o contrário de "não é outra
  mulher que tira ele de você" (H04) e alimenta o medo da rival que a peça quer desarmar. Uma comentarista que der um
  Google derruba o anúncio nos comentários. Usar o Coolidge como prova de "experiência nova com a MESMA mulher" é
  extrapolação (acreditabilidade > curiosidade, VVN).
- **Como citar:**
  1. Quem fala é a Vanessa, com nome e título. "Pesquisadores chamam" e "a ciência tem nome" saem (CONS-10: autoridade
     anônima é removida).
  2. Usar o fenômeno geral, que é exato e não sai pela culatra: "Na sexologia isso tem nome: habituação. O cérebro do
     homem vai desligando o que se repete sempre igual." Nenhum número.
  3. Se o comandante quiser manter "efeito Coolidge", a Rita arquiva antes a fonte primária no claims-map (CONS-09).
     Candidatos que **a Rita precisa conferir** (não citar na peça sem o PDF arquivado): Wilson, Kuehn & Beach (1963,
     ratos) e O'Donohue & Geer (1985, habituação da excitação sexual em homens). A frase tem de dizer "o mesmo estímulo
     repetido perde força", nunca "ele precisa de mulher nova".
  4. Sem tela de matéria (H12): manchete montada sobre "Coolidge" é editorial fabricado (META-A03).
- **Minha recomendação:** na R01, CIE com "habituação" e sem a palavra Coolidge. O mecanismo da VSL ("experiência física
  inédita", "porão dos vícios") se sustenta sozinho e o ângulo não perde força.

### (b) Depoimentos em 1ª pessoa encenados por avatar (podcast MAE, carrossel H20)
- **Não passam do jeito que estão.** A amiga A é personagem de IA que conta, como se tivesse vivido, que viu a aula e
  que "na mesma semana ele chegou mais cedo". Isso é testemunho fabricado de resultado: UNI-003 (bloqueante sem
  rótulo), REL-P03/CONS-02 (prazo de resultado afetivo) e UNI-009. Fora do squad, conflita com a regra do CONAR para
  testemunhais (devem refletir experiência real) e com o CDC art. 37 (publicidade enganosa). As políticas de anúncios
  da Meta vetam alegação enganosa, e imagem fotorrealista de IA pode receber o rótulo "Informações de IA". Rotular
  protege a conta e a operação.
- **O que salva o MAE:** o formato podcast funciona e o diálogo é o mais natural do lote. Fica com 3 mudanças:
  (1) "Cena dramatizada" na tela; (2) a amiga relata o que **a aula diz**, não o que aconteceu com ela (cortar a linha
  de resultado); (3) no H24, que usa as palavras da aluna real ("dez anos de casada, dois filhos… invisível"), o rótulo
  é "Relato real de aluna, dramatizado", com o print no claims-map.
- **Carrossel H20: KILL.** Lá o depoimento encenado É o conceito, e ainda fica ambíguo quem fala (card 5 com a Vanessa).
- **Avatar da própria Vanessa com voz clonada** (C1, C3, C4, C5, conforme o cabeçalho do lote): cada fala nova pede
  aprovação escrita dela do roteiro (CONS-10 exige consentimento). Ela é a expert do produto, então é formalidade, mas
  tem de constar.

### (c) "Na mesma semana ele chegou mais cedo" e "quinhentos quilômetros"
- **"Na mesma semana ele chegou mais cedo" (C2): cortar.** É resultado afetivo com prazo (REL-P03 e CONS-02, que
  proíbe prazo mesmo com estudo) na boca de personagem inventada (UNI-003). Proibido no conservador, sem negociação.
- **"Quinhentos quilômetros" (C3): [VERIFICAR] → hoje, cortar.** Nenhum arquivo da fundação registra esse detalhe: o
  briefing e o destino só têm "namorado que voltou após 6 meses". Se estiver escrito no print real, fica e o print vai
  para o claims-map. Se não estiver, é detalhe inventado (UNI-001/CONS-09). Há ainda um buraco de lógica: "terminou com
  o namorado… seis meses depois ele viajou" não liga o resultado à Sequência, que se faz na cama. O depoimento precisa
  dizer o que ela fez.
- Do mesmo tipo: "Sabe o que eles diziam? 'É sempre igual'." (H44) é uma fala atribuída aos clientes. Confirmar na
  transcrição da VSL2; se não estiver lá, vira "o que eu mais ouvia".

### (d) "Saiba mais" e o Jô: o destino sustenta?
- **"Saiba mais" + "aula gratuita": sustentado.** O destino-do-clique §5 registra o padrão literal dos AD050/060/075
  ("clica no botão saiba mais e assiste a aula gratuita"), a VSL se apresenta como aula gratuita e o Conflito 4 de
  precedência confirma o default em tease na Meta. GA-06 PASS no CTA das 30. Os criativos também acertam ao não falar
  de preço, pacote nem "curso", e ao pôr o botão na interface, sem botão desenhado na arte.
  Ressalva de conta para o Dante: a VSL termina em venda de 3 pacotes e mostra "sentadas com modelos". Em nicho adulto
  na Meta, a CONS-07 recomenda interstitial ou prelander. Registrar no plano de lançamento.
- **Jô: o destino sustenta como claim (claim nº 2 da VSL), mas falta a fonte primária.** No conservador (CONS-09), claim
  de mídia só fica com o trecho ou print do programa arquivado. Enquanto a Rita não arquivar, "que foi no Jô" sai do C2.
  Ao arquivar, conferir **em que papel** ela foi ao programa: se foi entrevistada como autora ou pela história de vida,
  "a sexóloga que foi no Jô" funde duas coisas. Aí o certo é "a Vanessa de Oliveira, que já deu entrevista no Jô".
- **"Sexóloga"** aparece em quase todas as peças. A CONS-10 pede nome + título + instituição. A Rita registra a formação
  ou instituição no claims-map. A copy não muda.

### (e) Cara de IA
**Taxa: 13 de 30 peças (43,3%) → GA-04 FAIL (limite 20%).** A causa é concentrada: **7 linhas** derrubam as 13 peças.
| Trecho | Tag | Peças afetadas |
|--------|-----|----------------|
| C1 0:08 "E não é falta de amor. Não é o seu corpo. Não é a sua idade." (tríade de negações) | [CHATGPT] | H01, H04, H12, H15 |
| C1 0:24 "Isso mexe na cabeça dele, não no que desligou." (não se entende) | [BOTECO] | H01, H04, H12, H15 |
| C3 0:16 "Não é joguinho. É como o desejo dele funciona." (frase binária) | [CHATGPT] | H36, H37, H44, H47 |
| C3 0:30 "Não depende de corpo, de idade, nem de experiência." (paralelismo de 3) | [CHATGPT] | H36, H37, H44, H47 |
| H59 "Nunca fez academia? Melhor." (pergunta com auto-resposta) | [CHATGPT] | H59 |
| H69 "Não é milagre. É técnica." (binária) | [CHATGPT] | H69 |
| H63 "Não é vergonha. É mobilidade." · H65 "Não é força. É ângulo." · H81 "Não é mais técnica. É a técnica certa, na hora certa." | [CHATGPT] | H63, H65, H81 |

- **Diagnóstico sistêmico:** o molde "Não é X. É Y." aparece 10+ vezes no lote. Ele vira tique de IA quando o Y é
  abstrato ("técnica", "ângulo", "mobilidade"). Passaram pela whitelist de beat (o Y é causa concreta): H04 "É a mesma
  noite, repetida"; C4 "Ela tem o quadril solto"; e o C5, que é literal do campeão AD075 ("sequência certa, ritmo
  certo, intenção certa"; validação de tráfego do mesmo produto vale mais que a heurística; exceção registrada, não
  precedente).
- [ESPELHO]: zero. O vocabulário das bocas (vira pro lado, tá cansado, invisível, mãe dos filhos, DR) é do avatar-verbatim.
- Suggestion (non-blocking): C5 "Mulher que sabe muito também é esquecida" pode ser ouvido como "distraída". Melhor
  "também cai no esquecimento".

### (f) 4 invariantes (GA-09) e essenciais Makepeace (GA-10) por peça
| Corpo / peça | Inv.1 hook | Inv.2 invalidação | Inv.3 mecanismo nomeado | Inv.4 prova (modo VVN) | Desejo | USP | Urgência | Ação |
|---|---|---|---|---|---|---|---|---|
| C1 CIE (4) | ✅ | ✅ conversa/lingerie | ✅ habituação + Sequência | ✅ print real casada 10 anos | ✅ | ✅ "nunca teve com você, na ordem" | ⚠️ só "assiste hoje" | ✅ |
| C2 MAE (4) | ✅ | ✅ jantar/viagem/terapia | ✅ Sequência nomeada | ✅ condicional (Jô a arquivar; depoimento encenado sai) | ✅ | ✅ "sem corpo novo, sem lingerie cara" | ⚠️ "vou assistir hoje" | ✅ CTA disfarçado |
| C3 CON (4) | ✅ | ✅ | ✅ | ✅ insider + print | ✅ | ✅ | ✅ contraste "mais uma conversa × aula" | ✅ |
| C4 MOB (4) | ✅ | ✅ academia/agachamento | ✅ quadril + pêndulo | ❌ **sem prova nenhuma** (o beat do blueprint PM4 caiu) | ✅ | ⚠️ | ❌ **sem urgência** | ✅ |
| C5 REP (4) | ✅ | ✅ | ✅ sequência/ritmo/intenção | ❌ **Vanessa não se identifica** | ✅ | ✅ | ⚠️ "assiste hoje" | ✅ |
| H05 | ✅ | ✅ | ❌ (descrito, sem nome) | ✅ "Vanessa, sexóloga" | ✅ | ❌ | ❌ | ✅ |
| H08 | ✅ | ✅ cards 1-3 | ❌ | ⚠️ foto sem título | ✅ | ❌ | ❌ | ✅ |
| H34 | ✅ | ⚠️ | ❌ | ✅ | ✅ | ❌ | ❌ | ✅ |
| H20 | ✅ | ❌ | ❌ | ❌ (encenado) | ✅ | ❌ | ❌ | ✅ |
| H51 | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ✅ "antes da próxima DR" | ✅ |
| H39 | ✅ | ✅ 3 conselhos | ❌ | ⚠️ "a Vanessa" | ✅ | ❌ | ❌ | ✅ |
| H63 | ✅ | ✅ | ✅ "é o quadril" (MUP teaser) | ⚠️ | ✅ | ❌ | ❌ | ✅ |
| H65 | ✅ | ✅ | ❌ ("ângulo" ≠ pêndulo) | ⚠️ | ✅ | ❌ | ❌ | ✅ |
| H81 | ✅ | ✅ | ✅ Sequência + ordem | ⚠️ foto real sem nome | ✅ | ✅ | ❌ | ✅ |
| H98 | ✅ | ✅ | ✅ "outra sequência, começo meio fim" | ⚠️ | ✅ | ✅ | ❌ | ✅ |

- Estático segue a régua adaptada do frameworks §7-A: inv.1 e inv.3 (nome) obrigatórios; inv.2 e inv.4 comprimidos
  (ausência = FLAG leve, nunca KILL por contagem). Vídeos de 40-52 s seguem a contagem integral.
- **Sistêmico → Estêvão:** (1) não existe blueprint para estático, e 7 de 10 estáticos não nomeiam o mecanismo. A Sofia
  escreveu sem espinha. (2) O beat de prova do PM4 caiu no script, e o PM5 (AD075) supõe público quente.
- **Essencial mais ausente: urgência** (14 peças: MOB × 4 + 9 estáticos + a fraca nas demais). **Depois: USP**
  (8 estáticos sem o nome do mecanismo não dizem "por que esta").

---

## Bloco de Lote
- **Verdicts:** 0 APPROVE (0%) / 15 FIX (50%) / 15 KILL (50%). Nota média 6,2. Nenhuma ≥ 8.
- **GA-04 Anti-IA: FAIL.** 13/30 = 43,3% (limite 20%). Tags: [CHATGPT] em 13 peças, [BOTECO] em 4, [ESPELHO] em 0.
  Top padrões: frase binária "Não é X. É Y." (6 ocorrências únicas), tríade de negação/paralelismo (2), pergunta-eco (1).
- **GA-05 Compliance: FAIL.** 30/30 com hit. Contagem por regra (por peça):
  CONS-06 ×30 · META-A01/CONS-01 ×19 · UNI-001/CONS-09 ×15 (Coolidge 5, Jô 4, "500 km/centenas/é sempre igual" 4,
  H69, H20) · CONS-05 ×11 (intrigantes de fato em rodada 1 conservadora) · CONS-10 ×9 · REL-P02/P03/CONS-02 ×8 ·
  REL-A01 ×6 · REL-P01 ×5 · UNI-003 ×5 · UNI-009/direito de imagem ×5 (takes MOB) · META-A03 ×1 · META-P05 (risco) ×1.
  **CONS-08 (2+ arriscados = KILL): 13 peças.** KILL por claim central: 2 (H69, H20).
- **GA-06 Congruência (PRIMÁRIO): FAIL, pontual, não sistêmico.** 6 incongruências: MOB × 4 + H63 (prometem "destravar
  o quadril" na aula grátis, mas a mobilidade está no pacote pago) e H12 (matéria falsa → VSL de venda). Não escala
  para a Helena.
- **GA-09 Estrutura: FAIL.** Vídeos: 8 FLAG por inv.4 ausente (MOB 4, REP 4). Estáticos: 7 FIX por inv.3 (nome do
  mecanismo) + 3 FLAG leve (credencial). Invariante mais ausente: **prova (vídeo) / nome do mecanismo (estático)** →
  escala para o Estêvão.
- **GA-10 Makepeace: FAIL.** 14 peças reprovadas. Mais ausente: urgência; depois USP.
- **Acreditabilidade > Curiosidade:** FLAG em H05 ("tem nome" sem dizer o nome), H12 (Coolidge como manchete), H01
  (acostumou = enjoou). [VERIFICAR]: Coolidge, Jô, "sexóloga" (instituição), "centenas de homens", "500 km",
  "é sempre igual".
- **Regras do dono:** cumpridas na direção (Veo/Nano Banana sem texto, legenda fixa na montagem, takes reais do banco
  SDA no CIE). Falhas: objetos dos carrosséis gerados por IA "fotográfica" (lingerie, boletos, lancheira, halteres,
  lençol, relógio: são coisas reais, é foto real); demonstração de mobilidade por IA (H63); takes minerados de
  criadora identificável em contexto sexual (MOB), que pedem modelo contratada ou banco licenciado.
- **Diversidade (critério 5): 7/10.** Cinco ângulos reais, três emoções, públicos novos (mães, 40+, experiente).
  Desconto: 16 dos 20 vídeos são a Vanessa em talking head; só o podcast muda o formato.
- **Pares safe/intrigante:** formalmente todos pareados (UNI-010 ok), mas a **CONS-05 manda a rodada 1 conservadora ser
  100% safe**, e o lote tem 17 intrigantes declarados. Releitura da Vera: 11 são intrigantes de fato (presumem a
  condição da leitora ou fazem clickbait: H01, H04, H12, H36, H37, H47, H55, H56, H69, H72, H73) e 6 são neutros
  (H23, H29, H44, H59, H74, H76). A reclassificação depende de o Capitão confirmar. Nenhum hook de vídeo é "safe" no
  sentido do UNI-010 (benefício direto e claro).
- **Strength:**
  - R01-REP-VAD-H76 ("Você conhece as posições. Ninguém te ensinou a ordem.") faz em 2 frases o que o lote inteiro
    tenta: contrarian, mecanismo teasado e limpo. É o tom a copiar.
  - R01-CON-CAR-H39 põe o **conselho** como inimigo, não a leitora. É a forma compliant do ângulo CON, e o C3 deveria
    ter seguido.
  - O diálogo do C2 é o texto mais humano do lote.
  - O CTA tease está congruente nas 30, sem preço, pacote nem botão falso.
  - O C1 usa o print real da aluna com a frase literal ("ele me olhou de um jeito que eu não via há anos").
- **Candidatas a ≥ 8 depois do FIX (regra do dono):** H76, H23, H29, H18 e, com o C5 corrigido, H74. Os estáticos,
  mesmo corrigidos, tendem a ficar entre 7 e 7,5 até ganharem blueprint.

## VEREDITO DO LOTE: **DEVOLVIDO** → Vitor (vídeo) e Sofia (estático), com escalas
GA-04 em 43,3% (> 20%) devolve o lote inteiro pela regra. GA-05, GA-06, GA-09 e GA-10 também falham.
A pedido do comandante, rodei as baterias 2-6 em modo **consultivo**. Pela regra o review pararia na bateria 1. Os
verdicts por peça acima são os que valem no reenvio, para o ciclo 2 não perder tempo. O reenvio reinicia o review do
zero (anti-IA primeiro).

**Escalas:**
1. **Capitão / comandante (divergência de interpretação, não liberei por conta própria):** o modo conservador
   (CONS-01: zero 2ª pessoa + problema; CONS-05: R01 100% safe) colide com a regra do dono de modelar os validados do
   nicho. Os validados da SDA (AD075 "você senta assim…") rodam em 2ª pessoa. Opção A: manter o conservador e os 15
   KILL ficam como estão. Opção B: o comandante baixa para o modo padrão por histórico de conta sem bloqueio; aí cerca
   de 9 KILL por CONS-08 viram FIX. A decisão é do comandante, não da Vera.
2. **Estêvão:** blueprint de estático (nome do mecanismo + credencial + urgência obrigatórios) e reforço do beat de
   prova no PM4/PM5.
3. **Rita:** criar o `brief-de-criativos.md` (claims-map) com a fonte primária do Coolidge (ou trocar por
   "habituação"), o trecho do Jô (e o papel em que ela foi), a formação de sexóloga, o print do namorado (500 km?) e a
   frase "é sempre igual".
4. **Dante:** renomear POD/DEM para códigos válidos; CONS-07 (interstitial) no plano de lançamento; público 18+.

---

## gates_log (para o Capitão registrar em STATE.json → pipeline.gates_log)
```json
[
  {"gate": "GA-04", "step": "09", "resultado": "FAIL", "detalhe": "13/30 = 43,3% > 20% — lote devolvido; 7 linhas causam as 13 falhas (C1 ×2, C3 ×2, H59, H69, H63/H65/H81)"},
  {"gate": "GA-05", "step": "09", "resultado": "FAIL", "detalhe": "30/30 com hit [CONSERVADOR]; CONS-06×30, META-A01/CONS-01×19, UNI-001/CONS-09×15, CONS-05×11, CONS-10×9, REL-P02/P03/CONS-02×8, REL-A01×6, REL-P01×5, UNI-003×5, UNI-009×5, META-A03×1; CONS-08 KILL×13; claims-map inexistente"},
  {"gate": "GA-06", "step": "09", "resultado": "FAIL", "detalhe": "6 incongruências pontuais (MOB×4 + H63: mobilidade não está na aula grátis; H12: matéria falsa); não sistêmico"},
  {"gate": "GA-09", "step": "09", "resultado": "FAIL", "detalhe": "vídeo: inv.4 (prova) ausente em MOB×4 e REP×4; estático: inv.3 (nome) ausente em 7/10, FLAG leve de prova em 3 — escalar Estêvão"},
  {"gate": "GA-10", "step": "09", "resultado": "FAIL", "detalhe": "14 peças reprovadas; urgência ausente em 13 (MOB×4 + 9 estáticos), USP ausente em 8 estáticos"}
]
```
