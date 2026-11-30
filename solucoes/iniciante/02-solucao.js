// Exercício 02: Normalizar nome
// Solução de referência: considere também testar casos inválidos.
export function resolver(nome){if(typeof nome!=="string")throw new TypeError("nome inválido");return nome.trim().toLowerCase();}
