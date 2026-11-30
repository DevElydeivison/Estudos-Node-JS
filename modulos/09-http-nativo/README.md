# 09 — HTTP com node:http

## Objetivos de aprendizagem

Ao concluir este módulo, você deverá conseguir explicar o conceito com suas palavras, executar o exemplo, identificar limites e aplicar o recurso a um caso real.

## Teoria e funcionamento

HTTP usa métodos, status, headers e corpo. Um servidor deve validar método, rota, tamanho de payload e responder com Content-Type correto. Não confie em dados externos.

### Vocabulário

- **Runtime:** ambiente que disponibiliza APIs para executar programas.
- **I/O:** operações de entrada e saída (rede, disco, etc.).
- **Assíncrono:** operação cujo resultado pode ser tratado posteriormente, sem bloquear necessariamente a execução principal.

## Exemplo executável

```bash
node modulos/09-http-nativo/exemplo.js
```

```javascript
import {createServer} from "node:http"; const server=createServer((req,res)=>{res.writeHead(200,{"content-type":"application/json; charset=utf-8"});res.end(JSON.stringify({metodo:req.method,url:req.url}));}); server.listen(0,()=>{console.log("Porta:",server.address().port);server.close();});
```

## Análise do código

Observe as importações `node:` (módulos nativos), os valores de entrada, o resultado no terminal e o tratamento de falhas. Execute novamente alterando parâmetros e registrando hipóteses antes de testar.

## Exercício de aprofundamento

Implemente rotas GET /health e GET /tempo e explique 404 versus 405.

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
