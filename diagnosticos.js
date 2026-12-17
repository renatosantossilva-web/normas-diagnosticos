/*
 * Regras de escrita dos diagnósticos (decididas a 29/09/2026, revistas a 17/12/2026).
 *
 * Fonte única, partilhada pela OftalmoApp e pela EletroApp (pacote
 * normas-diagnosticos). As aplicações, os scripts de importação e o
 * normalizar_diagnosticos.js usam todos este ficheiro. Se uma regra mudar, muda
 * aqui, acrescenta-se o caso a test/test_diagnosticos.js e lança-se uma versão nova.
 * Os acrescentos de eletrofisiologia estão marcados com "EletroApp".
 *
 *  1. Maiúscula só na primeira palavra e nos epónimos. Siglas, genes, algarismos
 *     romanos e letras isoladas (Padrão A, ligada ao X) ficam como estão.
 *  2. Sem lateralidade (OD, OE, ODE, AO) nem qualificadores ("provável", "em estudo").
 *  3. Medicamentos pela DCI, nunca pelo nome comercial.
 *  4. Formas decididas para os casos que tinham várias (Autismo -> Perturbação do
 *     espectro do autismo, NF1 -> Neurofibromatose tipo 1, genes só pelo símbolo...).
 *  5. Se o diagnóstico já existe na base de dados escrito de outra forma — outras
 *     maiúsculas, sem acento — usa-se a forma que já existe.
 */

// ── Epónimos ────────────────────────────────────────────────────────────────
// Qualquer palavra desta lista mantém a maiúscula. Acrescentar aqui os que faltarem.
const EPONIMOS = new Set(`
Adie Addison Aicardi Alagille Albright Alport Alström Angelman Apert Arnold Asperger Avellino
Axenfeld Bardet Barr Barré Bartter Barth Batten Beckwith Behçet Benedikt Berlin Best Biedl
Bielschowsky Bietti Bourneville Bowman Brown Bruch Brushfield Burkitt Chediak Chiari Coats Cockayne
Coffin Cogan Collins Cornelia Costello Crouzon Cushing Dandy Danlos DeSanto Descemet DiGeorge Doyne
Down Dravet Duane Eales Edwards Ehlers Elschnig Epstein Ewing Fabry Favre Fisher Fleischer Foster Foville
Fraumeni Fuchs Galeno Gastaut Gaucher Gibbs Goldenhar Goldmann Gorlin Gradenigo Graves Groenouw Guillain
Gunn Haab Harada Hashimoto Hay Hermansky Hess Hippel Hirschhorn Hodgkin Holmes Horner Hunt Hunter Hurler
Hutchinson Jansen Joubert Kabuki Kallmann Kaveggia Kawasaki Kayser Kearns Kennedy Kestenbaum Klinefelter
Klippel Knobloch Koyanagi Krimsky Krukenberg Laere Lange Langerhans Laurence Leber Leigh Lennox Li Lindau
Lisch Louis Lowe Lowry Lyme Magenis Marchesani Marcus Marfan Mason McCune Meesmann Miller Millard Mittendorf
Moebius Moon Mooren Muenke Müller Niemann Noonan Norrie Opitz Parinaud Patau Pearson Peters Pfeiffer Pick
Pierre Poland Posner Potocki Prader Pudlak Purtscher Recklinghausen Refsum Reis Reiter Rett Rieger Robin
Robinow Roth Rubinstein Sachs Saethre Salzmann Sayre Schlemm Schlossman Schnyder Senior Shaffer Shinawi
Siegrist Siris Sjögren Smith Sorsby Sotos Stargardt Stevens Stickler Still Sturge Tay Taybi Tenon Terrien
Terson Thygeson Tietz Tolosa Tourette Treacher Trenaunay Turner Usher Van Verheij Vialetto Vogt Waardenburg
Wagner Walker Weber Wegener Weill West Wiedemann Willi Williams Wilms Wilson Wolf Wolfram Wyburn Xia Zellweger
Zinn Chotzen Løken Lemli Marchesani Johnson Gubler Trantas Bücklers Behnke Thiel Hollenhorst Kniest
Oguchi Kjer Behr Spielmeyer Jansky Kufs Larsson Hallervorden Spatz North Carolina Bornholm
`.split(/\s+/).filter(Boolean));

// Nome comercial -> DCI. Chave em minúsculas, sem acentos.
const DCI = {
  'plaquinol': 'Hidroxicloroquina',
  'sabril': 'Vigabatrina',
  'orkambi': 'Lumacaftor/ivacaftor',
  'kaftrio': 'Elexacaftor/tezacaftor/ivacaftor',
  'kalydeco': 'Ivacaftor',
  'symkevi': 'Tezacaftor/ivacaftor',
  'dupixent': 'Dupilumab',
  'humira': 'Adalimumab',
  'roacutan': 'Isotretinoína',
  'nolvadex': 'Tamoxifeno',
  'myambutol': 'Etambutol',
  'rubifen': 'Metilfenidato', 'ritalina': 'Metilfenidato', 'concerta': 'Metilfenidato',
  'strattera': 'Atomoxetina',
  'depakine': 'Valproato de sódio',
  'topamax': 'Topiramato',
  'keppra': 'Levetiracetam',
  'tegretol': 'Carbamazepina',
  'metoject': 'Metotrexato',
  'lepicortinolo': 'Prednisolona',
  'deltacortril': 'Prednisolona',
  // EletroApp: medicamentos com toxicidade retiniana ou do nervo óptico
  'resochina': 'Cloroquina',
  'elmiron': 'Pentosano polissulfato de sódio',
  'gilenya': 'Fingolimod',
  'cordarone': 'Amiodarona',
  'melleril': 'Tioridazina',
  'desferal': 'Desferroxamina',
};

// Formas decididas para diagnósticos que apareciam escritos de várias maneiras.
const SINONIMOS = {
  'autismo': 'Perturbação do espectro do autismo',
  'pea': 'Perturbação do espectro do autismo',
  'nf1': 'Neurofibromatose tipo 1',
  'moebius': 'Síndrome de Moebius',
  'sindrome moebius': 'Síndrome de Moebius',
  'vacterl': 'Associação de VACTERL',
  'associacao vacterl': 'Associação de VACTERL',
  'diabete tipo 1': 'Diabetes tipo 1',
  'marcus gunn jaw winking': 'Síndrome de Marcus Gunn',
  'axenfeld-rieger': 'Síndrome de Axenfeld-Rieger',
  'bardet-biedl': 'Síndrome de Bardet-Biedl',
  'stargardt': 'Doença de Stargardt',
  'sindrome x fragil': 'Síndrome do X frágil',
  'sindrome de anti-elevacao': 'Síndrome anti-elevação',
  'atraso desenvolvimento': 'Atraso do desenvolvimento',
  'perturbacao espectro autismo': 'Perturbação do espectro do autismo',
  'hipoplasia nervo optico': 'Hipoplasia do nervo óptico',
  'coloboma nervo optico': 'Coloboma do nervo óptico',
  'coloboma iris': 'Coloboma da íris',
  // decididos na revisão de 29/09 e na importação do arquivo de imagens (01/10)
  'distrofia cone': 'Distrofia de cones',
  'disfuncao cone': 'Disfunção de cones',
  'paresia vii': 'Paralisia facial',
  'paresia vii par': 'Paralisia facial',
  'paralisia vii': 'Paralisia facial',
  'paralisia vii par': 'Paralisia facial',
  'excesso divergencia': 'Excesso de divergência',
  'insuficiencia divergencia': 'Insuficiência de divergência',
  'dupla paralisia elevadores': 'Dupla paralisia dos elevadores',
  'defice elevacao': 'Défice de elevação',
  'anomalia esfincter iris': 'Anomalia do esfíncter da íris',
  'persistencia de vitreo primario': 'Persistência do vítreo primário',
  'persistencia fibras de mielina': 'Persistência de fibras de mielina',
  'alteracoes pigmentares macula': 'Alterações pigmentares da mácula',
  'alteracoes pigmentares iris': 'Alterações pigmentares da íris',
  'lio de fixacao iris': 'LIO de fixação à íris',
  'tumor parotida': 'Tumor da parótida',
  'hernia da tenon': 'Hérnia da Tenon',
  'endotropia pos cirurgia de catarata': 'Endotropia pós-cirurgia de catarata',
  'pseudo paresia vi': 'Pseudoparésia VI',
  'pseudo endotropia': 'Pseudoendotropia',
  'pseudo exotropia': 'Pseudoexotropia',
  'pseudo sindrome de brown': 'Pseudossíndrome de Brown',
  'quisto dermoide': 'Quisto dermoide',
  'sindrome charge': 'CHARGE',
  'sindrome de hay wells': 'Síndrome de Hay-Wells',
  'phthisis bulbi': 'Phthisis bulbi',
  'transplante cornea': 'Transplante de córnea',
  'distrofia retina': 'Distrofia da retina',
  'coloboma cristalino': 'Coloboma do cristalino',
  'exposicao valvula de trabeculectomia': 'Exposição da válvula de trabeculectomia',
  // correcções do Renato à lista de termos da importação (01/10)
  'doenca de graves': 'Orbitopatia tiroideia',
  'endotropia acomodativa do adulto': 'Endotropia acomodativa',
  'endotropia ciclica': 'Estrabismo cíclico',
  'hemorragia conjuntiva': 'Hemorragia conjuntival',
  'hemorragia subconjuntival': 'Hemorragia conjuntival',
  // CPP = queratoplastia penetrante = transplante de córnea
  'cpp': 'Transplante de córnea',
  'pos cpp': 'Transplante de córnea',
  'qpp': 'Transplante de córnea',
  'queratoplastia penetrante': 'Transplante de córnea',
  // EletroApp: harmonização com "Distrofia de cones" e "Doença de Stargardt"
  'distrofia dos cones': 'Distrofia de cones',
  'distrofia cones': 'Distrofia de cones',
  'distrofia dos cones e bastonetes': 'Distrofia de cones e bastonetes',
  'distrofia de cones bastonetes': 'Distrofia de cones e bastonetes',
  'distrofia cones bastonetes': 'Distrofia de cones e bastonetes',
  'distrofia cone bastonete': 'Distrofia de cones e bastonetes',
  'distrofia macular de stargardt': 'Doença de Stargardt',
  'distrofia de stargardt': 'Doença de Stargardt',
  // decididos pelo Renato a 17/12/2026
  'retinose pigmentar': 'Retinopatia pigmentar',
  'distrofia de best': 'Doença de Best',
  'distrofia macular de best': 'Doença de Best',
  'best': 'Doença de Best',
};
// Padrões com captura, aplicados à forma sem acentos e em minúsculas.
const PADROES = [
  [/^rop grau (\d)$/, m => `ROP ${m[1]}`],
  [/^(?:paresia |paralisia )?(iii|iv|vi) par$/, m => `Parésia ${m[1].toUpperCase()}`],
  [/^(?:sindrome de )?duane tipo (\d|i{1,3}|iv)$/, m => `Síndrome de Duane tipo ${/\d/.test(m[1]) ? m[1] : m[1] === 'iv' ? 4 : m[1].length}`],
  [/^(?:gene|mutacao(?: do gene)?) ([a-z0-9-]+)$/, (m, o) => o.split(/\s+/).pop().toUpperCase()],
  [/^([a-z0-9-]+) mutacao$/, (m, o) => o.split(/\s+/)[0].toUpperCase()],
];

// ── Utilitários ─────────────────────────────────────────────────────────────
const semAcentos = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
// Chave para comparar dois diagnósticos: ignora maiúsculas, acentos e pontuação.
const chave = s => semAcentos(String(s || '').toLowerCase())
  .replace(/>/g, ' > ').replace(/[^a-z0-9>]+/g, ' ').replace(/\s+/g, ' ').trim();

const ROMANO = /^(i{2,3}|iv|vi{0,3}|ix|x{2,3})$/i;

// Acentos que costumam faltar. Só palavras sem outra leitura possível.
const ACENTOS = {
  sindrome: 'síndrome', doenca: 'doença', paresia: 'parésia', congenita: 'congénita',
  congenito: 'congénito', optico: 'óptico', optica: 'óptica', iris: 'íris', cornea: 'córnea',
  orbita: 'órbita', macula: 'mácula', hiperacao: 'hiperação', hipoacao: 'hipoação',
  uveite: 'uveíte', fistula: 'fístula', lupus: 'lúpus', insuficiencia: 'insuficiência',
  traumatica: 'traumática', traumatico: 'traumático', pos: 'pós', acidura: 'acidúria',
  aciduria: 'acidúria', homocistinuria: 'homocistinúria', cronica: 'crónica', cronico: 'crónico',
  midriase: 'midríase', virica: 'vírica',
};
function acentuar(p) {
  return p.replace(/[\p{L}]+/gu, w => {
    const certo = ACENTOS[w.toLowerCase()];
    if (!certo) return w;
    return w[0] === w[0].toUpperCase() ? certo[0].toUpperCase() + certo.slice(1) : certo;
  });
}
const PEQUENAS = new Set(['von', 'de', 'da', 'do', 'das', 'dos', 'e', 'em', 'com', 'por', 'ao', 'à', 'no', 'na', 'sem']);

function palavra(p, primeira, gritado) {
  const nucleo = p.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '');
  if (!nucleo) return p;
  if (/\d/.test(nucleo)) return p;                                              // PLA2G6, 3q29, GLUT-1
  const tudoMaiusculas = nucleo === nucleo.toUpperCase() && /\p{L}/u.test(nucleo);
  // Sigla: tudo em maiúsculas. Num texto escrito todo em maiúsculas só se
  // consideram siglas as palavras curtas (DVD, ROP, SHOX), senão era tudo sigla.
  if (tudoMaiusculas && nucleo.length >= 2 && (!gritado || nucleo.length <= 4) && !ROMANO.test(nucleo)) return p;
  if (!tudoMaiusculas && /\p{Lu}/u.test(nucleo.slice(1))) return p;            // DiGeorge, McCune, IIm
  if (nucleo.length === 1 && nucleo === nucleo.toUpperCase()) return p;         // Padrão A, ligado ao X
  if (ROMANO.test(nucleo)) return p.replace(nucleo, nucleo.toUpperCase());      // Parésia IV
  const minus = nucleo.toLowerCase();
  const cap = minus.charAt(0).toUpperCase() + minus.slice(1);
  if (!PEQUENAS.has(minus) && EPONIMOS.has(cap)) return p.replace(nucleo, cap);
  return p.replace(nucleo, primeira ? cap : minus);
}

function sentenceCase(s) {
  // "Escrito aos gritos": várias palavras, nenhuma minúscula, e alguma longa.
  // Uma palavra só em maiúsculas é uma sigla (CHARGE, MELAS), não um grito.
  const palavras = s.trim().split(/\s+/).filter(w => /\p{L}/u.test(w));
  const gritado = palavras.length >= 2 && !/\p{Ll}/u.test(s) && /\p{Lu}{5,}/u.test(s);
  let primeira = true;
  return s.split(/(\s+)/).map(tok => {
    if (/^\s+$/.test(tok)) return tok;
    const r = tok.split(/([-\/])/).map((sub, j) => j % 2 ? sub : palavra(sub, primeira && j === 0, gritado)).join('');
    if (/[\p{L}\d]/u.test(tok)) primeira = false;
    return r;
  }).join('');
}

// Tira lateralidade e qualificadores. Só no fim do texto (ou entre parênteses),
// para não mexer em "Hiperação OI", onde OI é o músculo e não o olho.
function limpar(s) {
  let t = String(s || '').replace(/\s+/g, ' ').trim();
  let antes;
  do {
    antes = t;
    t = t
      .replace(/\s*\((?:provavel|provável|em estudo|od|oe|ode|ao)\)\s*$/i, '')
      .replace(/^(?:provavel|provável)\s+/i, '')
      .replace(/\s+(?:provavel|provável|em estudo)$/i, '')
      .replace(/\s+(?:OD|OE|ODE|AO)$/i, '')
      .replace(/[\s,;.:-]+$/, '')
      .replace(/^(?:OD|OE|ODE|AO)$/i, '')
      .trim();
  } while (t !== antes);
  return t;
}

/**
 * Devolve o diagnóstico escrito segundo as regras, ou null se não sobrar nada.
 * `vocabulario` é a lista de diagnósticos já existentes (para reutilizar a forma
 * que já está em uso quando o que se escreveu só difere em maiúsculas ou acentos).
 */
// As tabelas acima estão escritas à mão; passam pela mesma chave que o texto
// escrito, para que "Axenfeld-Rieger" e "axenfeld rieger" coincidam.
const porChave = obj => Object.fromEntries(Object.entries(obj).map(([k, v]) => [chave(k), v]));
const DCI_K = porChave(DCI);
const SINONIMOS_K = porChave(SINONIMOS);

function normalizarDiagnostico(texto, vocabulario = []) {
  const limpo = limpar(texto);
  if (!limpo) return null;
  const k = chave(limpo);

  if (DCI_K[k]) return DCI_K[k];
  if (SINONIMOS_K[k]) return SINONIMOS_K[k];
  for (const [re, f] of PADROES) {
    const m = k.match(re);
    if (m) return f(m, limpo);
  }

  const convertido = sentenceCase(acentuar(limpo));
  // Preferir a forma que já existe, mas só se ela própria cumprir a regra — assim
  // um termo antigo mal escrito não se perpetua.
  for (const v of vocabulario) {
    if (chave(v) === k && sentenceCase(v) === v) return v;
  }
  return convertido;
}

// ── Siglas ──────────────────────────────────────────────────────────────────
// Escrita por extenso das siglas frequentes. Serve só para sugerir: a pessoa
// pode sempre manter a sigla. Chave em maiúsculas.
const SIGLAS = {
  AIJ: 'Artrite idiopática juvenil',
  AOC: 'Albinismo oculocutâneo',
  ACL: 'Amaurose congénita de Leber',
  CIA: 'Comunicação interauricular',
  CIV: 'Comunicação interventricular',
  CSNB: 'Cegueira noturna congénita estacionária',
  DM1: 'Diabetes tipo 1',
  DM2: 'Diabetes tipo 2',
  DMI: 'Degenerescência macular da idade',
  EHI: 'Encefalopatia hipóxico-isquémica',
  EM: 'Esclerose múltipla',
  ET: 'Endotropia',
  FEVR: 'Vitreorretinopatia exsudativa familiar',
  VEF: 'Vitreorretinopatia exsudativa familiar',
  FQ: 'Fibrose quística',
  HIC: 'Hipertensão intracraniana',
  HII: 'Hipertensão intracraniana idiopática',
  HTA: 'Hipertensão arterial',
  HT: 'Hipertropia',
  LPV: 'Leucomalácia periventricular',
  NF2: 'Neurofibromatose tipo 2',
  NOHL: 'Neuropatia óptica hereditária de Leber',
  NOIA: 'Neuropatia óptica isquémica anterior',
  PC: 'Paralisia cerebral',
  PHPV: 'Persistência do vítreo primário hiperplásico',
  PVPH: 'Persistência do vítreo primário hiperplásico',
  RCIU: 'Restrição de crescimento intrauterino',
  RP: 'Retinopatia pigmentar',
  SD: 'Síndrome de Down',
  T21: 'Síndrome de Down',
  TEA: 'Perturbação do espectro do autismo',
  XLRS: 'Retinosquise ligada ao X',
  XT: 'Exotropia',
  XTI: 'Exotropia intermitente',
  LIO: 'Lente intraocular',
  CPP: 'Transplante de córnea',
  // EletroApp
  CSC: 'Coriorretinopatia serosa central',
  OACR: 'Oclusão da artéria central da retina',
  OVCR: 'Oclusão da veia central da retina',
  LHON: 'Neuropatia óptica hereditária de Leber',
  AOD: 'Atrofia óptica dominante',
  NMO: 'Neuromielite óptica',
};

// Uma sigla é uma palavra em maiúsculas com pelo menos duas letras (pode ter
// algarismos: DM1, T21, genes). Algarismos romanos não contam.
const eSigla = w => /^[A-Z][A-Z0-9]*$/.test(w) && (w.match(/[A-Z]/g) || []).length >= 2 && !ROMANO.test(w)
  || /^[A-Z]\d+$/.test(w);   // T21

// Siglas do texto que ainda não aparecem em nenhum diagnóstico da base de dados.
function siglasNovas(texto, vocabulario = []) {
  const conhecidas = new Set(vocabulario.flatMap(v => String(v).split(/[\s\/-]+/)).filter(eSigla));
  return [...new Set(String(texto || '').split(/[\s\/-]+/).map(w => w.replace(/[^\wÀ-ÿ]/g, '')).filter(eSigla))]
    .filter(s => !conhecidas.has(s))
    .map(s => ({ sigla: s, extenso: SIGLAS[s] || null }));
}

// ── Termos parecidos ──────────────────────────────────────────────────────
function distancia(a, b) {
  if (a === b) return 0;
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return m[a.length][b.length];
}

// Diagnósticos já existentes que se parecem com o texto — para apanhar gralhas
// ("Exotropa intermitente") e variantes ("Distrofia macular" / "... em estudo").
function parecidos(texto, vocabulario = [], max = 3) {
  const k = chave(texto);
  if (k.length < 3) return [];
  const limite = Math.max(2, Math.round(k.length * 0.2));
  return vocabulario
    .map(v => {
      const kv = chave(v);
      if (kv === k) return null;
      const d = distancia(k, kv);
      const contem = (kv.includes(k) || k.includes(kv)) && Math.min(k.length, kv.length) >= 5;
      return d <= limite || contem ? { termo: v, d: contem ? Math.min(d, limite) : d } : null;
    })
    .filter(Boolean)
    .sort((a, b) => a.d - b.d || a.termo.localeCompare(b.termo))
    .slice(0, max)
    .map(x => x.termo);
}

/**
 * O que a aplicação precisa de saber antes de acrescentar um diagnóstico.
 *  - proposto: a forma segundo as regras (ou o texto tal como está, se as regras
 *    não deixarem nada — p. ex. "OD")
 *  - existe:   se essa forma já está na base de dados (então acrescenta-se sem perguntar)
 *  - vazio:    as regras não deixaram nada; só se regista se a pessoa confirmar
 *  - siglas:   siglas que ainda não existem na base, com sugestão por extenso
 *  - parecidos: diagnósticos existentes com escrita semelhante
 * Nunca recusa: decide só se é preciso perguntar.
 */
function analisarDiagnostico(texto, vocabulario = []) {
  const bruto = String(texto || '').replace(/\s+/g, ' ').trim();
  if (!bruto) return null;
  const n = normalizarDiagnostico(bruto, vocabulario);
  const vazio = n === null;
  const proposto = vazio ? sentenceCase(bruto) : n;
  const existe = vocabulario.includes(proposto);
  return {
    original: bruto,
    proposto,
    existe,
    vazio,
    siglas: existe ? [] : siglasNovas(proposto, vocabulario),
    parecidos: existe ? [] : parecidos(proposto, vocabulario),
  };
}

// ── Pesquisa com sinónimos ──────────────────────────────────────────────────
// Cada conceito tem:
//   termos — sinónimos verdadeiros: procurar qualquer um encontra todos;
//   inclui — termos mais específicos: procurar o conceito encontra-os, mas
//            procurar um deles não devolve os outros (procurar "Glioma" não traz
//            os meduloblastomas).
// Os conceitos editáveis vivem em sinonimos_pesquisa.json, na pasta de dados, para
// se acrescentarem sem reinstalar a aplicação. Este é o conteúdo inicial do ficheiro.
const CONCEITOS_INICIAIS = [
  { termos: ['Transplante de córnea', 'Queratoplastia', 'Queratoplastia penetrante', 'CPP', 'QPP'] },
  { termos: ['LIO', 'Lente intraocular', 'Pseudofaquia'], inclui: ['LIO de fixação à íris'] },
  { termos: ['LOE cerebral', 'Tumor cerebral', 'Tumores cerebrais'],
    inclui: ['Glioma', 'Glioma suprasselar', 'Meduloblastoma', 'Craniofaringioma', 'Ependimoma da fossa posterior'] },
  { termos: ['Paralisia facial', 'Parésia VII', 'VII par'] },
  { termos: ['Orbitopatia tiroideia', 'Doença de Graves', 'Oftalmopatia tiroideia'] },
  { termos: ['Retinopatia da prematuridade', 'ROP'], inclui: ['ROP 0', 'ROP 1', 'ROP 2', 'ROP 3'] },
  { termos: ['Craniossinostose'], inclui: ['Craniossinostose coronal', 'Síndrome de Apert', 'Síndrome de Crouzon', 'Síndrome de Muenke', 'Síndrome de Pfeiffer'] },
  { termos: ['Cardiopatia congénita'], inclui: ['Cardiopatia congénita (ALCAPA)', 'Coartação da aorta', 'Comunicação interventricular', 'Comunicação interauricular'] },
  // EletroApp
  { termos: ['Retinopatia pigmentar', 'Retinose pigmentar', 'Distrofia de bastonetes e cones'] },
  { termos: ['Distrofia de cones', 'Distrofia dos cones'], inclui: ['Distrofia de cones e bastonetes'] },
  { termos: ['Doença de Stargardt', 'Distrofia macular de Stargardt', 'Fundus flavimaculatus'] },
  { termos: ['Doença de Best', 'Distrofia de Best', 'Distrofia macular viteliforme'] },
  { termos: ['Neurite óptica', 'Nevrite óptica', 'Neuropatia óptica desmielinizante'] },
  { termos: ['Retinosquise ligada ao X', 'Retinosquise juvenil'] },
  { termos: ['Maculopatia tóxica'], inclui: ['Maculopatia por hidroxicloroquina', 'Toxicidade por hidroxicloroquina', 'Toxicidade por vigabatrina'] },
];

// Conceitos que saem das próprias regras: sigla <-> escrita por extenso, nome
// comercial <-> DCI, e as formas antigas <-> a forma decidida.
function conceitosDasRegras() {
  const c = [];
  for (const [s, e] of Object.entries(SIGLAS)) c.push({ termos: [s, e] });
  for (const [k, v] of Object.entries(DCI)) c.push({ termos: [k, v] });
  for (const [k, v] of Object.entries(SINONIMOS)) c.push({ termos: [k, v] });
  return c;
}

// Palavras curtas (siglas) só correspondem a palavras inteiras: procurar "ROP" não
// pode encontrar "Exotropia", nem "ET" encontrar "Hipermetropia".
function correspondeA(texto, alvo) {
  const t = chave(texto), a = chave(alvo);
  if (!a) return false;
  if (a.length <= 3) return (' ' + t + ' ').includes(' ' + a + ' ');
  return t.includes(a);
}

// Um conceito é activado se a pesquisa é um dos seus termos, ou o início de um
// deles ("LOE" activa "LOE cerebral", "queratoplastia" activa "Queratoplastia
// penetrante").
function activa(conceito, q) {
  return (conceito.termos || []).some(t => { const k = chave(t); return k === q || k.startsWith(q + ' ') });
}

/**
 * Expande uma pesquisa com os sinónimos e termos incluídos.
 * Devolve { alvos: [textos a procurar], acrescentados: [o que entrou além do escrito] }.
 */
function expandirPesquisa(texto, conceitosExtra = []) {
  const q = chave(texto);
  const alvos = new Map([[q, String(texto).trim()]]);
  if (q.length >= 2) {
    for (const c of [...conceitosExtra, ...conceitosDasRegras()]) {
      if (!activa(c, q)) continue;
      for (const t of [...(c.termos || []), ...(c.inclui || [])]) if (!alvos.has(chave(t))) alvos.set(chave(t), t);
    }
  }
  const lista = [...alvos.values()];
  return { alvos: lista, acrescentados: lista.slice(1) };
}

module.exports = {
  normalizarDiagnostico, analisarDiagnostico, siglasNovas, parecidos,
  expandirPesquisa, correspondeA, CONCEITOS_INICIAIS,
  sentenceCase, limpar, chave, EPONIMOS, DCI, SINONIMOS, SIGLAS
};
