// Exercício 20: Contar status
// Solução de referência: considere também testar casos inválidos.
export function resolver(registros){return registros.reduce((a,r)=>(a[r.status]=(a[r.status]??0)+1,a),{});}
