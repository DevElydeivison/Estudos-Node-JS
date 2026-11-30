# 🚀 Node.js — Do Básico ao Avançado

> Biblioteca prática de estudos em português: teoria, código executável, 45 exercícios com soluções e 3 projetos progressivos.

![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=nodedotjs&logoColor=white) ![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue) ![Idioma](https://img.shields.io/badge/idioma-PT--BR-blue)

## 🎯 Objetivo

Aprender a construir ferramentas de linha de comando, serviços HTTP e processadores de dados usando JavaScript no servidor. O material privilegia APIs nativas, contratos explícitos, segurança e testes reproduzíveis. **Não é um substituto integral da documentação oficial:** cada capítulo aponta caminhos para aprofundamento.

## 👤 Autor

**Elydeivison Cesar** — [GitHub](https://github.com/DevElydeivison) · [Portfólio](https://portfolioelydeivison.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/elydeivisoncesar/)

## ⚙️ Pré-requisitos

- Node.js 20+ (recomendado Node.js LTS atual); npm.
- Terminal e editor como VS Code.
- Não são necessárias dependências de terceiros para executar os exemplos e projetos.

```bash
node --version
npm test
npm run check
npm run start:api
```

## 📚 Estrutura

```text
modulos/        18 capítulos, README explicativo e exemplo.js
exercicios/     45 enunciados + guias de testes (15 por nível)
solucoes/       45 implementações de referência
projetos/       CLI de tarefas, API REST, analytics de streams
tests/          testes automatizados de exercícios e projetos
scripts/        verificação de sintaxe
GLOSSARIO.md    definições de termos
ROADMAP.md      cronograma de 18 semanas
CONTRIBUTING.md guia de contribuição
```

## 🧠 Trilha teórica

1. Ambiente, V8 e runtime
2. Módulos ESM e CommonJS
3. npm e package.json
4. Processos, ambiente e CLI
5. Sistema de arquivos
6. Buffers e streams
7. Event loop
8. Promises e async/await
9. HTTP nativo
10. REST e validação
11. Express e middleware (teoria + simulação sem dependências)
12. Persistência e bancos de dados
13. Autenticação e autorização
14. Segurança e limites
15. Testes com node:test
16. Observabilidade
17. Worker threads
18. Arquitetura, deploy e performance

Cada capítulo contém **conceito, vocabulário, código, análise, exercício de aprofundamento, erros comuns e revisão**.

## 🏋️ Exercícios

| Nível | Quantidade | Objetivo |
| --- | ---: | --- |
| Iniciante | 15 | lógica, strings, arrays e validação |
| Intermediário | 15 | contratos, transformação de dados e padrões de API |
| Avançado | 15 | segurança, hashing, janelas, controle de versão e análise |

Resolva primeiro em um arquivo próprio; só depois consulte `solucoes/`. Para conferir todas as soluções, execute `npm test`.

## 🛠️ Projetos

| Projeto | Foco | Execução |
| --- | --- | --- |
| Gerenciador de tarefas CLI | JSON, CLI, regras de negócio | `npm run start:cli -- listar` |
| API REST de tarefas | HTTP, validação, CRUD | `npm run start:api` |
| Analytics com streams | processamento incremental, CSV | `npm run start:reports` |

Consulte o README de cada projeto para exemplos e limitações.

## 🔒 Segurança e limitações

- Nunca versionar `.env` ou credenciais.
- A API de demonstração **não tem autenticação e usa memória**, portanto não é adequada a produção.
- A CLI persiste em JSON local, sem controle de concorrência.
- O parser CSV é intencionalmente simples e não suporta campos entre aspas.
- O módulo de Express apresenta conceitos, mas não inclui uma aplicação Express com dependências externas.

## 🧪 Qualidade

```bash
npm run check  # node --check em todos os arquivos JavaScript
npm test       # node:test + assert/strict
```

## 🗺️ Próximos aprofundamentos

PostgreSQL e migrações; autenticação com sessões; OpenAPI; integração contínua; testes de carga; tracing; Docker; deploy seguro; Fastify/Express real.

## 📖 Referências oficiais

- [Node.js API](https://nodejs.org/api/)
- [Node.js Learn](https://nodejs.org/en/learn)
- [MDN — JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)

## Licença

MIT. Consulte `LICENSE`.
