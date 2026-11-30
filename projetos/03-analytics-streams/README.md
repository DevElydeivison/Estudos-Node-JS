# Projeto 3 — Analytics com streams

**Nível:** avançado. Processamento incremental de CSV com `createReadStream` e `readline`, agregação de vendas por categoria, geração de relatório JSON e testes. Sem dependências.

```bash
npm run start:reports
node projetos/03-analytics-streams/src/index.js projetos/03-analytics-streams/dados/vendas.csv
```

**Formato CSV:** `categoria,valor` (sem campos entre aspas nem vírgulas escapadas). Os valores devem ser números positivos em formato decimal com ponto. Em produção, use parser CSV robusto, observabilidade, validação de schema e política de erros.
