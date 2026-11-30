// Exercício 38: Janela móvel
// Solução de referência: considere também testar casos inválidos.
export function resolver(valores,k){if(k<1||!Number.isInteger(k))throw new RangeError("k inválido");return valores.slice(k-1).map((_,i)=>valores.slice(i,i+k).reduce((a,b)=>a+b,0)/k);}
