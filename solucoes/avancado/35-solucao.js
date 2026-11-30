// Exercício 35: Top N por score
// Solução de referência: considere também testar casos inválidos.
export function resolver(itens,n){return [...itens].sort((a,b)=>b.score-a.score).slice(0,n);}
