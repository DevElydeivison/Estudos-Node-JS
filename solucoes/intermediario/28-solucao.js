// Exercício 28: Retentativa lógica
// Solução de referência: considere também testar casos inválidos.
export function resolver(tentativas,base=100){return Array.from({length:tentativas},(_,i)=>base*2**i);}
