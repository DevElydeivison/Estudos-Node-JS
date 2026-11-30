// Exercício 12: Paginar lista
// Solução de referência: considere também testar casos inválidos.
export function resolver(itens,pagina=1,tamanho=10){if(!Number.isInteger(pagina)||pagina<1||!Number.isInteger(tamanho)||tamanho<1)throw new RangeError("paginação inválida");return itens.slice((pagina-1)*tamanho,pagina*tamanho);}
