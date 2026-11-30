// Exercício 19: Interseção de listas
// Solução de referência: considere também testar casos inválidos.
export function resolver(a,b){const set=new Set(b);return [...new Set(a)].filter(x=>set.has(x));}
