# 12 — Persistência e bancos de dados

## Objetivos de aprendizagem

Ao concluir este módulo, você deverá conseguir explicar o conceito com suas palavras, executar o exemplo, identificar limites e aplicar o recurso a um caso real.

## Teoria e funcionamento

Arquivos JSON servem para protótipos, mas escrita concorrente pode perder dados. Bancos relacionais oferecem transações e constraints; use queries parametrizadas para evitar SQL injection.

### Vocabulário

- **Runtime:** ambiente que disponibiliza APIs para executar programas.
- **I/O:** operações de entrada e saída (rede, disco, etc.).
- **Assíncrono:** operação cujo resultado pode ser tratado posteriormente, sem bloquear necessariamente a execução principal.

## Exemplo executável

```bash
node modulos/12-bancos-e-persistencia/exemplo.js
```

```javascript
const usuario={id:1,nome:"Ana"}; const json=JSON.stringify(usuario); console.log(JSON.parse(json).nome);
```

## Análise do código

Observe as importações `node:` (módulos nativos), os valores de entrada, o resultado no terminal e o tratamento de falhas. Execute novamente alterando parâmetros e registrando hipóteses antes de testar.

## Exercício de aprofundamento

Compare persistência em JSON e PostgreSQL com duas requisições simultâneas.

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
