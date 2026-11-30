// Exercício 40: Agrupar por mês
// Solução de referência: considere também testar casos inválidos.
export function resolver(itens){return itens.reduce((a,i)=>{const m=new Date(i.data).toISOString().slice(0,7);a[m]=(a[m]??0)+i.valor;return a;},{});}
