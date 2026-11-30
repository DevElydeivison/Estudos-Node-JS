# 17 — Workers e concorrência

## Objetivos de aprendizagem

Ao concluir este módulo, você deverá conseguir explicar o conceito com suas palavras, executar o exemplo, identificar limites e aplicar o recurso a um caso real.

## Teoria e funcionamento

worker_threads são úteis para trabalho CPU-bound; I/O normalmente já se beneficia de APIs assíncronas. Workers têm custo de inicialização e comunicação. Avalie fila, cancelamento e memória.

### Vocabulário

- **Runtime:** ambiente que disponibiliza APIs para executar programas.
- **I/O:** operações de entrada e saída (rede, disco, etc.).
- **Assíncrono:** operação cujo resultado pode ser tratado posteriormente, sem bloquear necessariamente a execução principal.

## Exemplo executável

```bash
node modulos/17-worker-threads/exemplo.js
```

```javascript
import {Worker,isMainThread,parentPort} from "node:worker_threads"; if(isMainThread){const w=new Worker(new URL(import.meta.url));w.on("message",v=>console.log("resultado",v));}else{parentPort.postMessage(6*7);}
```

## Análise do código

Observe as importações `node:` (módulos nativos), os valores de entrada, o resultado no terminal e o tratamento de falhas. Execute novamente alterando parâmetros e registrando hipóteses antes de testar.

## Exercício de aprofundamento

Compare Promise.all para I/O com Worker para cálculo intensivo.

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
