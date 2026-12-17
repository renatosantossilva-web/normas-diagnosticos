#!/usr/bin/env node
/*
 * Aplica as regras de diagnosticos.js a todos os diagnósticos já gravados.
 *
 * Serve para voltar a pôr a base de dados em ordem se as regras mudarem (um epónimo
 * novo, um medicamento novo na lista de DCI), ou depois de uma importação.
 *
 * Uso (a partir da pasta da aplicação):
 *   npm run normalizar -- "<pasta de dados>"             simulação
 *   npm run normalizar -- "<pasta de dados>" --aplicar   executa
 *
 * Faz cópia de segurança do patients.json e escreve um log com cada alteração.
 *
 * O campo dos diagnósticos é detetado: "patologias" na OftalmoApp, "diagnosticos"
 * na EletroApp (ou indicado com --campo <nome>). Pode estar gravado como texto JSON
 * ou como lista; mantém-se o formato em que cada doente já estava.
 */
const fs = require('fs')
const path = require('path')
const { normalizarDiagnostico } = require('./diagnosticos.js')

const dataFolder = process.argv[2]
const aplicar = process.argv.includes('--aplicar')
const src = dataFolder && path.join(dataFolder, 'patients.json')
if (!src || !fs.existsSync(src)) {
  console.error('Uso: node normalizar_diagnosticos.js "<pasta de dados>" [--aplicar] [--campo <nome>]')
  process.exit(1)
}

const bruto = fs.readFileSync(src, 'utf8')
const doentes = JSON.parse(bruto)
const iCampo = process.argv.indexOf('--campo')
const CAMPO = iCampo > 0 ? process.argv[iCampo + 1]
  : doentes.some(x => x && 'diagnosticos' in x) ? 'diagnosticos' : 'patologias'
const lista = x => { let a = x[CAMPO]; if (typeof a === 'string') { try { a = JSON.parse(a) } catch { a = [a] } } return Array.isArray(a) ? a : [] }

// O vocabulário é o que já existe, para que um termo escrito de outra maneira
// convirja para a forma em uso.
const vocab = [...new Set(doentes.flatMap(lista).filter(t => typeof t === 'string'))]
// Nunca apaga: se as regras não deixarem nada (p. ex. um "OD" que alguém registou
// de propósito), o termo fica como está.
const mapa = new Map(vocab.map(t => [t, normalizarDiagnostico(t, vocab) ?? t]))
const mudancas = [...mapa].filter(([a, b]) => a !== b)

const cont = {}
doentes.forEach(x => lista(x).forEach(t => { cont[t] = (cont[t] || 0) + 1 }))
console.log(`campo: ${CAMPO} | doentes: ${doentes.length} | diagnósticos distintos: ${vocab.length} | a alterar: ${mudancas.length}`)
mudancas.forEach(([a, b]) => console.log(`  ${String(cont[a]).padStart(4)}× ${a}  ->  ${b}`))

if (!aplicar) { console.log('\nSimulação. Nada foi alterado. Corre outra vez com --aplicar.'); process.exit(0) }
if (!mudancas.length) { console.log('\nNada a fazer.'); process.exit(0) }

const carimbo = new Date().toISOString().slice(0, 19).replace(/[:T-]/g, '')
fs.writeFileSync(path.join(dataFolder, `patients.backup-normalizacao-${carimbo}.json`), bruto)

const log = []
let tocados = 0
for (const x of doentes) {
  const era = typeof x[CAMPO] === 'string'
  const antes = lista(x)
  const depois = []
  for (const t of antes) {
    const n = typeof t === 'string' ? mapa.get(t) : t
    if (!depois.includes(n)) depois.push(n)
  }
  if (JSON.stringify(antes) !== JSON.stringify(depois)) {
    tocados++
    log.push(`${x.processo}\t${antes.join(' | ')}\t${depois.join(' | ')}`)
    x[CAMPO] = era ? JSON.stringify(depois) : depois
  }
}
const tmp = src + '.tmp'
fs.writeFileSync(tmp, JSON.stringify(doentes, null, 2))
fs.renameSync(tmp, src)
fs.writeFileSync(path.join(dataFolder, `normalizacao-${carimbo}.tsv`), 'processo\tantes\tdepois\n' + log.join('\n'))
console.log(`\ndoentes alterados: ${tocados}`)
console.log(`cópia de segurança: patients.backup-normalizacao-${carimbo}.json`)
console.log(`log: normalizacao-${carimbo}.tsv`)
