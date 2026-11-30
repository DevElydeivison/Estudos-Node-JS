// Exercício 34: Deduplicar eventos
// Solução de referência: considere também testar casos inválidos.
export function resolver(eventos){return [...new Map(eventos.map(e=>[e.id,e])).values()];}
