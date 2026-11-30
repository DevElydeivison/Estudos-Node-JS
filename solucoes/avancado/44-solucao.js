// Exercício 44: Sanitizar cabeçalho
// Solução de referência: considere também testar casos inválidos.
export function resolver(valor){if(typeof valor!=="string"||/[\r\n]/.test(valor))throw new Error("header inválido");return valor.trim();}
