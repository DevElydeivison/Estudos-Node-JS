// Exercício 11: Calcular média
// Solução de referência: considere também testar casos inválidos.
export function resolver(notas){return notas.length?notas.reduce((a,b)=>a+b,0)/notas.length:null;}
