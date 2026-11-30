# 06 — Buffers e streams

## Objetivos de aprendizagem

Ao concluir este módulo, você deverá conseguir explicar o conceito com suas palavras, executar o exemplo, identificar limites e aplicar o recurso a um caso real.

## Teoria e funcionamento

Buffer representa bytes. Streams processam dados incrementalmente e ajudam com backpressure, evitando carregar arquivos grandes por inteiro. pipeline gerencia propagação de erros.

### Vocabulário

- **Runtime:** ambiente que disponibiliza APIs para executar programas.
- **I/O:** operações de entrada e saída (rede, disco, etc.).
- **Assíncrono:** operação cujo resultado pode ser tratado posteriormente, sem bloquear necessariamente a execução principal.

## Exemplo executável

```bash
node modulos/06-buffers-e-streams/exemplo.js
```

```javascript
import {Readable} from "node:stream"; import {pipeline} from "node:stream/promises"; import {Writable} from "node:stream"; await pipeline(Readable.from(["olá"," ","stream"]),new Writable({write(c,e,cb){process.stdout.write(c);cb();}})); console.log();
```

## Análise do código

Observe as importações `node:` (módulos nativos), os valores de entrada, o resultado no terminal e o tratamento de falhas. Execute novamente alterando parâmetros e registrando hipóteses antes de testar.

## Exercício de aprofundamento

Compare readFile e createReadStream para arquivos de 1 GB.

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
