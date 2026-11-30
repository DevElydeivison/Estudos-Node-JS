// Exercício 01: Somar argumentos
// Solução de referência: considere também testar casos inválidos.
export function resolver(a,b){if(!Number.isFinite(a)||!Number.isFinite(b))throw new TypeError("números inválidos");return a+b;}
