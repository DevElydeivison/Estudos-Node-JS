// Exercício 37: Resumo de logs
// Solução de referência: considere também testar casos inválidos.
export function resolver(logs){return logs.reduce((a,l)=>(a[l.level]=(a[l.level]??0)+1,a),{});}
