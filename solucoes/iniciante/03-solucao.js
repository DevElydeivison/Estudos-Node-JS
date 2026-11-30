// Exercício 03: Contar palavras
// Solução de referência: considere também testar casos inválidos.
export function resolver(frase){return frase.trim()?frase.trim().split(/\s+/).length:0;}
