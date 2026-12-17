/*
 * Regras de escrita dos diagnósticos (diagnosticos.js).
 * Uso: npm test
 */
const { normalizarDiagnostico: n } = require('../diagnosticos.js');

const VOCAB = ['Síndrome de Brown', 'Exotropia intermitente', 'Endotropia não acomodativa',
  'Hipermetropia > 2', 'Parésia IV', 'Hiperação OI', 'Síndrome de Duane tipo 1'];

const casos = [
  // maiúsculas e epónimos
  ['Exotropia Intermitente', 'Exotropia intermitente'],
  ['ENDOTROPIA NÃO ACOMODATIVA', 'Endotropia não acomodativa'],
  ['amaurose congénita de leber', 'Amaurose congénita de Leber'],
  ['Síndrome de beckwith-wiedemann', 'Síndrome de Beckwith-Wiedemann'],
  ['síndrome de treacher collins', 'Síndrome de Treacher Collins'],
  ['Doença De Coats', 'Doença de Coats'],
  ['síndrome de sturge-weber', 'Síndrome de Sturge-Weber'],
  ['Doença de von hippel-lindau', 'Doença de von Hippel-Lindau'],
  ['sindrome de DiGeorge', 'Síndrome de DiGeorge'.normalize()],   // ver nota abaixo
  // siglas, genes, romanos, letras isoladas
  ['LOE Cerebral', 'LOE cerebral'],
  ['Parésia iv congénita', 'Parésia IV congénita'],
  ['Aumento CA/A', 'Aumento CA/A'],
  ['Padrão V', 'Padrão V'],
  ['Raquitismo Hipofosfatémico Ligado ao X', 'Raquitismo hipofosfatémico ligado ao X'],
  ['Doença Congénita da Glicosilação Tipo IIm', 'Doença congénita da glicosilação tipo IIm'],
  ['PLA2G6', 'PLA2G6'],
  ['Microdeleção 3Q29', 'Microdeleção 3Q29'],
  ['SHOX', 'SHOX'],
  ['CHARGE', 'CHARGE'],
  ['MELAS', 'MELAS'],
  ['NEDSDV', 'NEDSDV'],
  ['Síndrome CASK', 'Síndrome CASK'],
  ['Hiperação OI', 'Hiperação OI'],
  // lateralidade e qualificadores
  ['Hipertropia OD', 'Hipertropia'],
  ['Cicatriz coriorretiniana ODE', 'Cicatriz coriorretiniana'],
  ['Leucoma (OE)', 'Leucoma'],
  ['Distrofia macular em estudo', 'Distrofia macular'],
  ['Provável síndrome de Stickler', 'Síndrome de Stickler'],
  ['Shaken baby (provável)', 'Shaken baby'],
  ['  Nistagmo latente.  ', 'Nistagmo latente'],
  // DCI
  ['Plaquinol', 'Hidroxicloroquina'],
  ['plaquinol', 'Hidroxicloroquina'],
  ['Orkambi', 'Lumacaftor/ivacaftor'],
  ['Sabril', 'Vigabatrina'],
  ['Hidroxicloroquina', 'Hidroxicloroquina'],
  ['Roacutan', 'Isotretinoína'],
  // formas decididas
  ['Autismo', 'Perturbação do espectro do autismo'],
  ['NF1', 'Neurofibromatose tipo 1'],
  ['Moebius', 'Síndrome de Moebius'],
  ['VACTERL', 'Associação de VACTERL'],
  ['ROP Grau 2', 'ROP 2'],
  ['Duane tipo 3', 'Síndrome de Duane tipo 3'],
  ['Duane Tipo II', 'Síndrome de Duane tipo 2'],
  ['Duane tipo IV', 'Síndrome de Duane tipo 4'],
  ['Parésia VI par', 'Parésia VI'],
  ['III par', 'Parésia III'],
  ['Midriase', 'Midríase'],
  ['Transplante Córnea', 'Transplante de córnea'],
  ['Pós CPP', 'Transplante de córnea'],
  ['Queratoplastia penetrante', 'Transplante de córnea'],
  ['Doença de Graves', 'Orbitopatia tiroideia'],
  ['Hemorragia subconjuntival', 'Hemorragia conjuntival'],
  ['LIO de fixação à íris', 'LIO de fixação à íris'],
  ['PHACE', 'PHACE'],
  ['Gene PHEX', 'PHEX'],
  ['Mutação GUCY2D', 'GUCY2D'],
  ['WAC Mutação', 'WAC'],
  ['Axenfeld-Rieger', 'Síndrome de Axenfeld-Rieger'],
  ['Atraso Desenvolvimento', 'Atraso do desenvolvimento'],
  ['Parésia VII', 'Paralisia facial'],
  ['Paralisia VII par', 'Paralisia facial'],
  ['Excesso Divergência', 'Excesso de divergência'],
  ['Pseudo Exotropia', 'Pseudoexotropia'],
  ['Síndrome CHARGE', 'CHARGE'],
  ['Hérnia da Ténon', 'Hérnia da Tenon'],
  ['Distrofia Cone', 'Distrofia de cones'],
  // EletroApp
  ['Distrofia dos cones', 'Distrofia de cones'],
  ['Distrofia dos Cones e Bastonetes', 'Distrofia de cones e bastonetes'],
  ['Distrofia macular de Stargardt', 'Doença de Stargardt'],
  ['Elmiron', 'Pentosano polissulfato de sódio'],
  ['Resochina', 'Cloroquina'],
  ['doença de oguchi', 'Doença de Oguchi'],
  ['Atrofia óptica de kjer', 'Atrofia óptica de Kjer'],
  ['Distrofia macular de north carolina', 'Distrofia macular de North Carolina'],
  ['Retinose Pigmentar OD', 'Retinopatia pigmentar'],
  ['Distrofia de Best', 'Doença de Best'],
  ['RETINOSE PIGMENTAR', 'Retinopatia pigmentar'],
  ['Maculopatia por hidroxicloroquina provável', 'Maculopatia por hidroxicloroquina'],
  // reutilizar a forma existente
  ['sindrome de brown', 'Síndrome de Brown'],
  ['exotropia INTERMITENTE', 'Exotropia intermitente'],
  ['hipermetropia >2', 'Hipermetropia > 2'],
  // nada sobra
  ['OD', null],
  ['   ', null],
  ['(provável)', null],
];

let falhas = 0;
const { analisarDiagnostico: an } = require('../diagnosticos.js');
const VOCAB2 = [...VOCAB, 'DVD', 'Artrite idiopática juvenil', 'Diplopia', 'Hidroxicloroquina'];
const analises = [
  // [descrição, entrada, verificação]
  ['termo existente entra sem perguntar', 'diplopia', a => a.existe && a.proposto === 'Diplopia'],
  ['medicamento existente (pela DCI) entra sem perguntar', 'Plaquinol', a => a.existe && a.proposto === 'Hidroxicloroquina'],
  ['termo novo pede confirmação', 'Tabagismo materno', a => !a.existe && !a.vazio && a.proposto === 'Tabagismo materno'],
  ['sintoma novo também é aceite (só pede confirmação)', 'Fotofobia', a => !a.existe && a.proposto === 'Fotofobia'],
  ['"OD" não é recusado: fica como está, marcado vazio', 'OD', a => a.vazio && a.proposto === 'OD'],
  ['sigla nova conhecida vem com sugestão', 'AIJ', a => a.siglas.length === 1 && a.siglas[0].extenso === 'Artrite idiopática juvenil'],
  ['sigla nova desconhecida vem sem sugestão', 'XYZW', a => a.siglas.length === 1 && a.siglas[0].extenso === null],
  ['sigla já usada na base não é "nova"', 'DVD', a => a.existe && a.siglas.length === 0],
  ['sigla dentro de um termo maior', 'ET alternante', a => a.siglas.some(s => s.sigla === 'ET' && s.extenso === 'Endotropia')],
  ['algarismos romanos não são siglas', 'Parésia VI congénita', a => a.siglas.length === 0],
  ['gralha sugere o termo existente', 'Exotropa intermitente', a => a.parecidos.includes('Exotropia intermitente')],
  ['variante sugere o termo existente', 'Síndrome de Brown adquirido', a => a.parecidos.includes('Síndrome de Brown')],
  ['texto vazio não produz nada', '   ', a => a === null],
];
for (const [desc, entrada, ok] of analises) {
  const r = an(entrada, VOCAB2);
  const passou = !!ok(r);
  if (!passou) falhas++;
  console.log(`${passou ? '✅' : '❌'} ${desc}${passou ? '' : '   ' + JSON.stringify(r)}`);
}
// Pesquisa com sinónimos
const { expandirPesquisa: ex, correspondeA: cor, CONCEITOS_INICIAIS: CI } = require('../diagnosticos.js');
const tem = (q, t) => ex(q, CI).alvos.some(a => cor(t, a));
const pesquisas = [
  ['CPP encontra transplante de córnea', () => tem('CPP', 'Transplante de córnea')],
  ['cpp (minúsculas) também', () => tem('cpp', 'Transplante de córnea')],
  ['queratoplastia encontra transplante de córnea', () => tem('queratoplastia', 'Transplante de córnea')],
  ['transplante de córnea encontra queratoplastia', () => tem('Transplante de córnea', 'Queratoplastia penetrante')],
  ['LIO encontra lente intraocular', () => tem('LIO', 'Lente intraocular')],
  ['lente intraocular encontra LIO de fixação à íris', () => tem('lente intraocular', 'LIO de fixação à íris')],
  ['LOE cerebral encontra glioma', () => tem('LOE cerebral', 'Glioma')],
  ['LOE cerebral encontra meduloblastoma', () => tem('LOE cerebral', 'Meduloblastoma')],
  ['LOE sozinho activa o conceito', () => tem('LOE', 'Craniofaringioma')],
  ['tumores cerebrais encontra LOE cerebral', () => tem('tumores cerebrais', 'LOE cerebral')],
  ['glioma NÃO encontra meduloblastoma', () => !tem('Glioma', 'Meduloblastoma')],
  ['Plaquinol encontra hidroxicloroquina', () => tem('Plaquinol', 'Hidroxicloroquina')],
  ['hidroxicloroquina encontra registos antigos com Plaquinol', () => tem('hidroxicloroquina', 'Plaquinol')],
  ['autismo encontra PEA', () => tem('autismo', 'Perturbação do espectro do autismo')],
  ['ET encontra Endotropia', () => tem('ET', 'Endotropia não acomodativa')],
  ['ROP NÃO encontra Exotropia', () => !tem('ROP', 'Exotropia intermitente')],
  ['ET NÃO encontra Hipermetropia', () => !tem('ET', 'Hipermetropia > 2')],
  ['retinopatia da prematuridade encontra ROP 2', () => tem('retinopatia da prematuridade', 'ROP 2')],
  ['pesquisa sem acentos encontra com acentos', () => tem('sindrome de brown', 'Síndrome de Brown')],
  ['pesquisa parcial continua a funcionar', () => tem('exotrop', 'Exotropia intermitente')],
  ['"cerebral" não activa os tumores', () => !tem('cerebral', 'Glioma')],
  ['EletroApp: retinopatia pigmentar encontra retinose pigmentar', () => tem('retinopatia pigmentar', 'Retinose pigmentar')],
  ['EletroApp: distrofia de cones encontra cones e bastonetes', () => tem('distrofia de cones', 'Distrofia de cones e bastonetes')],
  ['EletroApp: distrofia de cones e bastonetes NÃO encontra só cones', () => !tem('distrofia de cones e bastonetes', 'Distrofia dos cones')],
  ['EletroApp: Stargardt encontra registos antigos', () => tem('Doença de Stargardt', 'Distrofia macular de Stargardt')],
  ['EletroApp: CSC encontra coriorretinopatia serosa central', () => tem('CSC', 'Coriorretinopatia serosa central')],
  ['acrescentados não inclui o próprio termo', () => !ex('CPP', CI).acrescentados.map(x => x.toLowerCase()).includes('cpp')],
];
for (const [desc, f] of pesquisas) { const ok = !!f(); if (!ok) falhas++; console.log(`${ok ? '✅' : '❌'} ${desc}${ok ? '' : '   ' + JSON.stringify(ex(desc.split(' ')[0], CI).alvos)}`); }
for (const [entrada, esperado] of casos) {
  const obtido = n(entrada, VOCAB);
  const ok = obtido === esperado;
  if (!ok) falhas++;
  console.log(`${ok ? '✅' : '❌'} ${JSON.stringify(entrada).padEnd(52)} -> ${JSON.stringify(obtido)}${ok ? '' : `   (esperado ${JSON.stringify(esperado)})`}`);
}
console.log(`\n${falhas === 0 ? '>>> TODOS OS TESTES PASSARAM' : `>>> ${falhas} TESTE(S) FALHARAM`} (${casos.length + analises.length + pesquisas.length} casos)`);
process.exit(falhas ? 1 : 0);
