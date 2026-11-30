// Exercício 07: Validar email simples
// Solução de referência: considere também testar casos inválidos.
export function resolver(email){return typeof email==="string"&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);}
