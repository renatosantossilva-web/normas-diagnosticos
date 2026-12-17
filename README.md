# normas-diagnosticos

Regras de escrita dos diagnósticos usadas pela **OftalmoApp** e pela **EletroApp**. As regras estão descritas em [NORMAS.md](NORMAS.md).

| Ficheiro | Para que serve |
|---|---|
| `diagnosticos.js` | As regras e a pesquisa com sinónimos (CommonJS, sem dependências) |
| `normalizar_diagnosticos.js` | Reaplica as regras a uma base de dados existente |
| `test/test_diagnosticos.js` | Os casos de teste (`npm test`) |

## Como as aplicações o usam

Cada aplicação tem no `package.json`, em `devDependencies`, uma versão fixa:

```json
"normas-diagnosticos": "github:renatosantossilva-web/normas-diagnosticos#v1.0.0"
```

O webpack inclui as regras no `bundle.js`, por isso o instalador não precisa de `node_modules`.

## Mudar uma regra

1. Editar `diagnosticos.js`, acrescentar o caso a `test/test_diagnosticos.js` e correr `npm test`.
2. Atualizar `NORMAS.md`.
3. Subir a versão no `package.json` (ex.: 1.0.0 → 1.1.0), fazer commit e criar a tag:
   ```
   git tag v1.1.0
   git push origin main --tags
   ```
4. Em cada aplicação, mudar `#v1.0.0` para `#v1.1.0` no `package.json`, correr `npm install` e, para corrigir os registos antigos:
   ```
   npm run normalizar -- "<pasta de dados>"             (simulação)
   npm run normalizar -- "<pasta de dados>" --aplicar   (executa)
   ```

Como o repositório é privado, o `npm install` usa as credenciais do Git do Windows (as mesmas com que se faz `git push`).
