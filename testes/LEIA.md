# Testes

Precisa de Node 22 e Java 11+. Nada aqui toca no banco de dados real: tudo roda no emulador, com o projeto `demo-balcao`.

```
npm i firebase-tools@14 firebase@10.12.2 @firebase/rules-unit-testing@3 playwright-core
npx firebase emulators:start --only firestore,auth --project demo-balcao   # em outra janela
node testes/regras.test.mjs    # regras de acesso
EXTRA=./telas.mjs node testes/app.test.mjs   # app no navegador
```

`sw.js` guarda o programa para abrir sem internet. Ao trocar a versão do Firebase no `index.html`, troque também em `sw.js` e aumente o número de `CACHE`.
