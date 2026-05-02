# agents-sandbox-node

Repo sandbox del sistema multi-agente Claude Max.

NO es producción. Los agentes Dev iteran libremente acá: branches, commits, PRs.

## Run local
```
npm install
npm test
npm start
```

## Estructura
- `src/app.js` — fábrica de Express app
- `src/server.js` — bind del puerto (entry point)
- `tests/*.test.js` — suite Jest + supertest
