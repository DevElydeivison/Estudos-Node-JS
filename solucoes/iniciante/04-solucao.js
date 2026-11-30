// Exercício 04: Filtrar pares
// Solução de referência: considere também testar casos inválidos.
export function resolver(numeros){return numeros.filter(n=>Number.isInteger(n)&&n%2===0);}
