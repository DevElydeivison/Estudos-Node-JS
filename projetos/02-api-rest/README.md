# Projeto 2 — API REST de tarefas

**Nível:** intermediário. Servidor com `node:http`, rotas GET/POST/PATCH/DELETE, validação de JSON, limites de payload e respostas padronizadas. Sem bibliotecas externas.

```bash
npm run start:api
curl http://localhost:3000/health
curl -X POST http://localhost:3000/tarefas -H 'Content-Type: application/json' -d '{"titulo":"Estudar APIs"}'
curl http://localhost:3000/tarefas
```

**Endpoints:** GET `/health`; GET `/tarefas`; GET `/tarefas/:id`; POST `/tarefas`; PATCH `/tarefas/:id`; DELETE `/tarefas/:id`.

**Limitações intencionais:** armazenamento em memória (reiniciar apaga os dados), sem autenticação, sem rate limiting persistente, sem banco de dados. Não publique em produção sem esses controles. Exercícios de evolução: PostgreSQL, paginação, logs e autenticação.
