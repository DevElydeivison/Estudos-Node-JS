// Exercício 05: Maior valor
// Solução de referência: considere também testar casos inválidos.
export function resolver(valores){if(!valores.length)throw new Error("lista vazia");return Math.max(...valores);}
