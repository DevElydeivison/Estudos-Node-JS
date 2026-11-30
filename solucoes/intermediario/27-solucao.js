// Exercício 27: Criar índice
// Solução de referência: considere também testar casos inválidos.
export function resolver(registros){return Object.fromEntries(registros.map(r=>[r.id,r]));}
