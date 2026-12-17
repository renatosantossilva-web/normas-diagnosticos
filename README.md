# normas-diagnosticos

Regras de escrita dos diagnósticos usadas pela **OftalmoApp** e pela **EletroApp**. As regras estão descritas em [NORMAS.md](NORMAS.md).

| Ficheiro | Para que serve |
|---|---|
| `diagnosticos.js` | As regras e a pesquisa com sinónimos (CommonJS, sem dependências) |
| `normalizar_diagnosticos.js` | Reaplica as regras a uma base de dados existente |
| `test/test_diagnosticos.js` | Os casos de teste (`npm test`) |

## Como as aplicações o usam

Cada aplicação tem no `package.json`, em `devDependencies`, uma versão fixa, indicada por uma tag (`#v1.1.0`) ou pelo commit:

```json
"normas-diagnosticos": "git+https://github.com/renatosantossilva-web/normas-diagnosticos.git#<tag ou commit>"
```

A versão 1.0.0 está fixada pelo commit, porque a tag não pôde ser enviada a partir da sessão do Claude. Para criar a tag no Windows: `git tag v1.0.0 <commit>` e `git push origin v1.0.0`.

O webpack inclui as regras no `bundle.js`, por isso o instalador não precisa de `node_modules`.

## Mudar uma regra

1. Editar `diagnosticos.js`, acrescentar o caso a `test/test_diagnosticos.js` e correr `npm test`.
2. Atualizar `NORMAS.md`.
3. Subir a versão no `package.json` (ex.: 1.0.0 → 1.1.0), fazer commit e criar a tag:
   ```
   git tag v1.1.0
   git push origin main --tags
   ```
4. Em cada aplicação, mudar a versão no `package.json` para `#v1.1.0`, correr `npm install` e, para corrigir os registos antigos:
   ```
   npm run normalizar -- "<pasta de dados>"             (simulação)
   npm run normalizar -- "<pasta de dados>" --aplicar   (executa)
   ```

Como o repositório é privado, o `npm install` usa as credenciais do Git do Windows (as mesmas com que se faz `git push`).
