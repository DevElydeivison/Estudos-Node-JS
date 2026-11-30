// Exercício 21: Normalizar query
// Solução de referência: considere também testar casos inválidos.
export function resolver(filtros){return Object.fromEntries(Object.entries(filtros).filter(([,v])=>v!==""&&v!==null&&v!==undefined));}
