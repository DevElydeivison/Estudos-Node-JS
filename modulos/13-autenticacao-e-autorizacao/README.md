# 13 — Autenticação e autorização

## Objetivos de aprendizagem

Ao concluir este módulo, você deverá conseguir explicar o conceito com suas palavras, executar o exemplo, identificar limites e aplicar o recurso a um caso real.

## Teoria e funcionamento

Autenticação verifica identidade; autorização decide acesso. Senhas devem usar hash resistente como scrypt/argon2/bcrypt, com salt; cookies de sessão precisam de HttpOnly, Secure e SameSite adequados.

### Vocabulário

- **Runtime:** ambiente que disponibiliza APIs para executar programas.
- **I/O:** operações de entrada e saída (rede, disco, etc.).
- **Assíncrono:** operação cujo resultado pode ser tratado posteriormente, sem bloquear necessariamente a execução principal.

## Exemplo executável

```bash
node modulos/13-autenticacao-e-autorizacao/exemplo.js
```

```javascript
import {scryptSync,randomBytes,timingSafeEqual} from "node:crypto"; const salt=randomBytes(16); const hash=scryptSync("senha-exemplo",salt,32); console.log(timingSafeEqual(hash,scryptSync("senha-exemplo",salt,32)));
```

## Análise do código

Observe as importações `node:` (módulos nativos), os valores de entrada, o resultado no terminal e o tratamento de falhas. Execute novamente alterando parâmetros e registrando hipóteses antes de testar.

## Exercício de aprofundamento

Explique por que base64 não é hash de senha e compare 401 com 403.

## Erros comuns e boas práticas

- Confundir JavaScript da linguagem com APIs específicas do Node.js.
- Ignorar erros de I/O e validação de dados externos.
- Utilizar operações síncronas pesadas em servidores HTTP.
- Documentar pressupostos e testar cenários de borda.

## Revisão

1. Qual problema este recurso resolve?
2. Em que situação não seria a melhor escolha?
3. Como você verificaria seu comportamento com testes?

## Referências

- [Documentação oficial do Node.js](https://nodejs.org/api/)
- [MDN — JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
