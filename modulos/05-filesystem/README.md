# 05 — Sistema de arquivos

## Objetivos de aprendizagem

Ao concluir este módulo, você deverá conseguir explicar o conceito com suas palavras, executar o exemplo, identificar limites e aplicar o recurso a um caso real.

## Teoria e funcionamento

node:fs/promises fornece APIs assíncronas; use path para caminhos portáveis e trate ENOENT. Escritas atômicas podem usar arquivo temporário e rename quando apropriado.

### Vocabulário

- **Runtime:** ambiente que disponibiliza APIs para executar programas.
- **I/O:** operações de entrada e saída (rede, disco, etc.).
- **Assíncrono:** operação cujo resultado pode ser tratado posteriormente, sem bloquear necessariamente a execução principal.

## Exemplo executável

```bash
node modulos/05-filesystem/exemplo.js
```

```javascript
import {mkdtemp,writeFile,readFile,rm} from "node:fs/promises"; import {tmpdir} from "node:os"; import {join} from "node:path"; const dir=await mkdtemp(join(tmpdir(),"node-aula-")); try {await writeFile(join(dir,"nota.txt"),"Olá"); console.log(await readFile(join(dir,"nota.txt"),"utf8"));} finally {await rm(dir,{recursive:true,force:true});}
```

## Análise do código

Observe as importações `node:` (módulos nativos), os valores de entrada, o resultado no terminal e o tratamento de falhas. Execute novamente alterando parâmetros e registrando hipóteses antes de testar.

## Exercício de aprofundamento

Explique por que não concatenar caminhos fornecidos por usuários sem validação.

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
