// Exercício 17: Ordenar produtos
// Solução de referência: considere também testar casos inválidos.
export function resolver(produtos){return [...produtos].sort((a,b)=>a.preco-b.preco);}
