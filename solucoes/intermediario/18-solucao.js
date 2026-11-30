// Exercício 18: Somar pedidos
// Solução de referência: considere também testar casos inválidos.
export function resolver(itens){return itens.reduce((s,i)=>s+i.preco*i.quantidade,0);}
