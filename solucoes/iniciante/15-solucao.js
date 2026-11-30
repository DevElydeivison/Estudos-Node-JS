// Exercício 15: Validar porta
// Solução de referência: considere também testar casos inválidos.
export function resolver(porta){const n=Number(porta);return Number.isInteger(n)&&n>=1&&n<=65535;}
