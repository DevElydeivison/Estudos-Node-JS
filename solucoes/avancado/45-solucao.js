// Exercício 45: Calcular backoff com teto
// Solução de referência: considere também testar casos inválidos.
export function resolver(tentativas,base=100,teto=1000){return Array.from({length:tentativas},(_,i)=>Math.min(teto,base*2**i));}
