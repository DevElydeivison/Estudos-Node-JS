# Projeto 1 — Gerenciador de tarefas CLI

**Nível:** iniciante/intermediário. CLI sem dependências externas, persistência em JSON, validação e operações de cadastro, listagem, conclusão e exclusão.

```bash
node projetos/01-gerenciador-tarefas/src/cli.js adicionar "Estudar Node.js"
node projetos/01-gerenciador-tarefas/src/cli.js listar
node projetos/01-gerenciador-tarefas/src/cli.js concluir 1
node projetos/01-gerenciador-tarefas/src/cli.js excluir 1
```

Dados são armazenados em `data/tarefas.json` e ignorados pelo Git. **Limitação:** persistência por arquivo não é apropriada para gravações concorrentes. Evolua com SQLite/PostgreSQL e testes de integração.
