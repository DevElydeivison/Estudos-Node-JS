// Exercício 13: Mascarar identificador
// Solução de referência: considere também testar casos inválidos.
export function resolver(texto){return "*".repeat(Math.max(0,texto.length-4))+texto.slice(-4);}
