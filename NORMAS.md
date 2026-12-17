# Normas de escrita e introdução de diagnósticos

Documento de referência com as regras decididas na OftalmoApp (29/09/2026, revistas a 01/10/2026) e alargadas na EletroApp (17/12/2026).

Fonte única: `diagnosticos.js` deste repositório (`renatosantossilva-web/normas-diagnosticos`), instalado como pacote nas duas aplicações (OftalmoApp e EletroApp). As aplicações, os processos principais e os scripts usam todos esse ficheiro. Se uma regra mudar, muda aqui e em mais lado nenhum.

---

## 1. Princípios gerais

1. **A lista de "diagnósticos" não é só de diagnósticos.** Serve para tudo o que se quer monitorizar: doenças, medicamentos, sintomas, e no futuro dados demográficos.
2. **Nada é recusado.** Um termo que já existe entra logo. Um termo novo, uma sigla nova ou um texto que as regras esvaziam pede confirmação, e a pessoa pode sempre manter o que escreveu.
3. **Uma forma por conceito.** Se o termo já existe na base escrito de outra maneira (maiúsculas, acentos, pontuação), usa-se a forma que já existe, desde que essa forma cumpra as regras. Assim um termo antigo mal escrito não se perpetua.
4. **As regras aplicam-se em todos os pontos de entrada**: botões de patologias base, sugestões, texto livre, importações e scripts.

---

## 2. Regras de escrita

### 2.1 Maiúsculas: sentence case
- Maiúscula **só na primeira palavra e nos epónimos**. Substituiu o Title Case usado até 27/08/2026.
  - `Exotropia intermitente`, `Hipoplasia do nervo óptico`, `Doença de Stargardt`, `Síndrome de Bardet-Biedl`.
- Mantêm-se como estão:
  - **Siglas** (palavra toda em maiúsculas com 2+ letras): `ROP`, `DVD`, `CHARGE`, `MELAS`, `LIO`.
  - **Genes** e tudo o que tem algarismos: `PLA2G6`, `3q29`, `GLUT-1`.
  - **Algarismos romanos**, sempre em maiúsculas: `Parésia VI`, `Parésia IV`.
  - **Letras isoladas**: `Padrão A`, `Retinosquise ligada ao X`.
  - Palavras com maiúscula interna: `DiGeorge`, `McCune`.
- Texto escrito todo em maiúsculas ("aos gritos") é convertido; nesse caso só palavras até 4 letras são tratadas como siglas.
- Preposições e artigos (`de`, `da`, `do`, `e`, `em`, `com`, `von`...) ficam em minúsculas, mesmo junto a epónimos.
- Lista de epónimos: conjunto `EPONIMOS` em `diagnosticos.js` (Duane, Brown, Leber, Stargardt, Best, Usher, Coats, Marfan, Stickler, etc.). Acrescentar lá os que faltarem.

### 2.2 Acentos
- Corrigem-se automaticamente os acentos que costumam faltar, só em palavras sem outra leitura possível: síndrome, doença, parésia, congénita/o, óptico/a, íris, córnea, órbita, mácula, uveíte, insuficiência, pós, crónica/o, etc. (tabela `ACENTOS`).
- Grafia: **óptico** (com p), como está em uso na base.

### 2.3 Síndromes, doenças e associações
- Síndromes sempre com "Síndrome de": `Síndrome de Duane tipo 1`, `Síndrome de Moebius`, `Síndrome de Axenfeld-Rieger`.
- Associações com "Associação de": `Associação de VACTERL`.
- Exceção mantida como sigla: `CHARGE`.
- Tipos em algarismos árabes: `Síndrome de Duane tipo 1` (não "tipo I"), `Neurofibromatose tipo 1`.

### 2.4 Sem lateralidade nem qualificadores
- Retira-se **OD, OE, ODE, AO** do fim do texto ou entre parênteses.
- Retira-se **"provável"** e **"em estudo"** (no início, no fim ou entre parênteses).
- Só se mexe no fim do texto, para não estragar casos como `Hiperação OI` (OI é o músculo, não o olho).
- Se depois de limpar não sobrar nada (ex.: só "OD"), a aplicação pergunta "Registar mesmo assim?" e, se a pessoa insistir, fica como escreveu.

### 2.5 Genes
- Só pelo símbolo, em maiúsculas: "Gene CRB1", "Mutação do gene CRB1", "CRB1 mutação" → `CRB1`.

### 2.6 Medicamentos
- **Sempre pela DCI**, nunca pelo nome comercial.
- Combinações com **barra**, não "+": `Lumacaftor/ivacaftor`.
- Exemplos decididos (tabela `DCI`):

| Escrito | Fica |
|---|---|
| Plaquinol | Hidroxicloroquina |
| Sabril | Vigabatrina |
| Orkambi | Lumacaftor/ivacaftor |
| Kaftrio | Elexacaftor/tezacaftor/ivacaftor |
| Kalydeco | Ivacaftor |
| Symkevi | Tezacaftor/ivacaftor |
| Dupixent | Dupilumab |
| Humira | Adalimumab |
| Roacutan | Isotretinoína |
| Nolvadex | Tamoxifeno |
| Myambutol | Etambutol |
| Rubifen / Ritalina / Concerta | Metilfenidato |
| Strattera | Atomoxetina |
| Depakine | Valproato de sódio |
| Topamax | Topiramato |
| Keppra | Levetiracetam |
| Tegretol | Carbamazepina |
| Metoject | Metotrexato |
| Lepicortinolo / Deltacortril | Prednisolona |

### 2.7 Prefixo pseudo-
- Colado à palavra, com a regra do "rr/ss" do português: `Pseudoexotropia`, `Pseudoendotropia`, `Pseudoparésia VI`, `Pseudossíndrome de Brown`.

### 2.8 Preposições completas
- Escreve-se por inteiro: `Atraso do desenvolvimento`, `Coloboma da íris`, `Hipoplasia do nervo óptico`, `Distrofia de cones`, `Excesso de divergência`, `LIO de fixação à íris`.

### 2.9 Siglas
- Ao introduzir uma sigla que **ainda não existe** na base, a aplicação sugere a forma por extenso. A pessoa pode aceitar ou manter a sigla.
- Se o termo é só uma sigla conhecida, a caixa de confirmação já vem preenchida com a forma por extenso.
- Siglas que **se mantêm** como sigla por decisão: `LIO`, `PHACE`, `ROP` (com o grau: `ROP 1`, `ROP 2`, `ROP 3`).
- Tabela de sugestões (`SIGLAS`): AIJ → Artrite idiopática juvenil; ACL → Amaurose congénita de Leber; AOC → Albinismo oculocutâneo; CSNB → Cegueira noturna congénita estacionária; DM1/DM2 → Diabetes tipo 1/2; EHI → Encefalopatia hipóxico-isquémica; FEVR/VEF → Vitreorretinopatia exsudativa familiar; FQ → Fibrose quística; HIC/HII → Hipertensão intracraniana (idiopática); LPV → Leucomalácia periventricular; NOHL → Neuropatia óptica hereditária de Leber; NOIA → Neuropatia óptica isquémica anterior; PC → Paralisia cerebral; PHPV/PVPH → Persistência do vítreo primário hiperplásico; RCIU → Restrição de crescimento intrauterino; RP → Retinopatia pigmentar; SD/T21 → Síndrome de Down; TEA → Perturbação do espectro do autismo; XLRS → Retinosquise ligada ao X; ET → Endotropia; XT → Exotropia; XTI → Exotropia intermitente; HT → Hipertropia; CIA/CIV → Comunicação interauricular/interventricular; HTA, EM, DMI, NF2.

---

## 3. Formas decididas (sinónimos que convergem)

| Escrito de várias formas | Forma única |
|---|---|
| Autismo, PEA, TEA, Perturbação espectro autismo | Perturbação do espectro do autismo |
| NF1 | Neurofibromatose tipo 1 |
| Moebius, Síndrome Moebius | Síndrome de Moebius |
| VACTERL, Associação VACTERL | Associação de VACTERL |
| Síndrome CHARGE | CHARGE |
| Marcus Gunn jaw winking | Síndrome de Marcus Gunn |
| Stargardt | Doença de Stargardt |
| Síndrome X frágil | Síndrome do X frágil |
| Síndrome de anti-elevação | Síndrome anti-elevação |
| Síndrome de Hay Wells | Síndrome de Hay-Wells |
| Duane tipo I / II / III | Síndrome de Duane tipo 1 / 2 / 3 |
| ROP grau N | ROP N |
| III par / IV par / VI par (com ou sem paresia/paralisia) | Parésia III / Parésia IV / Parésia VI |
| Parésia VII, Paralisia VII, VII par | Paralisia facial |
| CPP, Pós CPP, QPP, Queratoplastia penetrante | Transplante de córnea |
| Doença de Graves | Orbitopatia tiroideia |
| Endotropia acomodativa do adulto | Endotropia acomodativa |
| Endotropia cíclica | Estrabismo cíclico |
| Hemorragia conjuntiva / subconjuntival | Hemorragia conjuntival |
| Diabete tipo 1, DM1 | Diabetes tipo 1 |
| Distrofia cone / Disfunção cone | Distrofia de cones / Disfunção de cones |
| Distrofia retina | Distrofia da retina |
| Persistência de vítreo primário | Persistência do vítreo primário |
| Pseudo exotropia / Pseudo endotropia / Pseudo paresia VI | Pseudoexotropia / Pseudoendotropia / Pseudoparésia VI |
| Pseudo síndrome de Brown | Pseudossíndrome de Brown |
| Endotropia pos cirurgia de catarata | Endotropia pós-cirurgia de catarata |

Outras decisões:
- `Tuberoma` mantém-se (é lesão da esclerose tuberosa).
- Erros refrativos nas patologias base com limiar: `Miopia > 2`, `Miopia > 6`, `Hipermetropia > 2`, `Hipermetropia > 6`, `Astigmatismo > 1,5`, `Astigmatismo > 4` (vírgula decimal portuguesa; por isso a exportação CSV não usa vírgula para separar patologias).

---

## 4. Como se introduz um diagnóstico (fluxo na aplicação)

Todas as formas de acrescentar passam por uma única função (`addPathology` → `analisarDiagnostico`):

1. **Patologias base**: botões fixos com os termos mais usados do serviço.
2. **Mais comuns na base de dados**: os 20 termos mais frequentes (fora das base), como botões.
3. **Texto livre** com sugestões enquanto se escreve, tiradas de todos os termos já existentes.
4. Ao confirmar, `analisarDiagnostico(texto, vocabulario)` devolve:
   - `proposto`: a forma segundo as regras;
   - `existe`: se essa forma já está na base → **entra logo, sem perguntar** (e mostra "Registado como «…»" se diferir do que se escreveu);
   - `vazio`: as regras não deixaram nada (ex.: "OD");
   - `siglas`: siglas novas, com sugestão por extenso;
   - `parecidos`: até 3 termos existentes com escrita semelhante (distância de edição ≤ 20% ou um contido no outro), para apanhar gralhas como "Exotropa intermitente".
5. Se não existe, abre a janela **"Diagnóstico novo"**: mostra o que foi escrito e o que as regras propõem, botões para trocar siglas pela forma por extenso, botões com os termos parecidos (um clique usa o existente), e uma caixa editável. O texto final volta a passar pelas regras antes de gravar.
6. A ficha não grava sem pelo menos um diagnóstico.

Armazenamento: cada doente tem `patologias` como lista de textos (array). Na exportação CSV ficam numa só coluna separadas por `" | "`, com `;` como separador de colunas e BOM UTF-8 (para o Excel em português).

---

## 5. Pesquisa com sinónimos

- A pesquisa ignora maiúsculas, acentos e pontuação (função `chave`).
- Siglas até 3 letras só correspondem a palavras inteiras ("ROP" não encontra "Exotropia", "ET" não encontra "Hipermetropia").
- Cada filtro expande-se automaticamente com:
  1. As próprias regras: sigla ↔ extenso, nome comercial ↔ DCI, forma antiga ↔ forma decidida.
  2. Conceitos editáveis em **`sinonimos_pesquisa.json` na pasta de dados** (partilhado por todos, editável sem reinstalar; criado pela aplicação se não existir; se estiver estragado, mostra aviso e é ignorado):
     - `termos`: sinónimos verdadeiros (procurar qualquer um encontra todos);
     - `inclui`: termos mais específicos (procurar o conceito encontra-os, mas procurar um deles não devolve os outros. Ex.: "LOE cerebral" encontra glioma e meduloblastoma; "Glioma" não encontra meduloblastoma).
- A interface mostra "+ N sinónimos" e a lista do que foi acrescentado à pesquisa.

Conceitos iniciais: Transplante de córnea / Queratoplastia / CPP / QPP; LIO / Lente intraocular / Pseudofaquia (inclui LIO de fixação à íris); LOE cerebral / Tumor cerebral (inclui Glioma, Meduloblastoma, Craniofaringioma, Ependimoma…); Paralisia facial / Parésia VII; Orbitopatia tiroideia / Doença de Graves; Retinopatia da prematuridade / ROP (inclui ROP 0–3); Craniossinostose (inclui Apert, Crouzon, Muenke, Pfeiffer); Cardiopatia congénita (inclui CIA, CIV, Coartação da aorta).

---

## 6. Manutenção e harmonização da base existente

- Para acrescentar regras: editar `EPONIMOS`, `DCI`, `SINONIMOS`, `SIGLAS`, `PADROES` ou `CONCEITOS_INICIAIS` em `diagnosticos.js`, **acrescentar o caso a `test/test_diagnosticos.js`**, correr `npm test` e lançar uma versão nova (ver README).
- Para reaplicar as regras à base inteira de uma aplicação (após mudar regras ou depois de uma importação), na pasta da aplicação:
  ```
  npm run normalizar -- "<pasta de dados>"            (simulação)
  npm run normalizar -- "<pasta de dados>" --aplicar  (executa)
  ```
  Deteta o campo (`patologias` na OftalmoApp, `diagnosticos` na EletroApp), faz cópia de segurança do `patients.json`, escreve log de cada alteração e nunca apaga.
- Importações em massa passam pelas mesmas regras; correr a simulação no fim deve dar 0 alterações.

---

## 7. Diferenças entre as aplicações

- A OftalmoApp não grava uma ficha sem diagnóstico. A EletroApp grava com **pelo menos um diagnóstico ou um exame** (decidido a 17/12/2026).
- Os botões de patologias base são de cada aplicação, mas têm de estar escritos segundo estas regras.

---

## 8. Acrescentos da EletroApp (17/12/2026)

Marcados "EletroApp" em `diagnosticos.js`; aplicam-se também na OftalmoApp.

- Epónimos: Oguchi, Kjer, Behr, Spielmeyer, Jansky, Kufs, Larsson, Hallervorden, Spatz, North, Carolina, Bornholm.
- DCI: Resochina → Cloroquina; Elmiron → Pentosano polissulfato de sódio; Gilenya → Fingolimod; Cordarone → Amiodarona; Melleril → Tioridazina; Desferal → Desferroxamina.
- Formas decididas: Distrofia dos cones → `Distrofia de cones`; Distrofia dos cones e bastonetes → `Distrofia de cones e bastonetes`; Distrofia macular de Stargardt → `Doença de Stargardt`; Retinose pigmentar → `Retinopatia pigmentar` (RP); Distrofia de Best → `Doença de Best` (decididos a 17/12/2026).
- Siglas: CSC, OACR, OVCR, LHON, AOD, NMO.
- Conceitos de pesquisa: Retinopatia pigmentar (Retinose) pigmentar, Distrofia de cones, Stargardt, Best, Neurite óptica, Retinosquise ligada ao X, Maculopatia tóxica.
- Patologias base da EletroApp reescritas segundo as regras: `Distrofia de cones`, `Distrofia de cones e bastonetes`, `Retinopatia pigmentar`, `Doença de Stargardt`, `Doença de Best`.
