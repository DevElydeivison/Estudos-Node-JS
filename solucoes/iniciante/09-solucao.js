// Exercício 09: Agrupar por tipo
// Solução de referência: considere também testar casos inválidos.
export function resolver(itens){return itens.reduce((acc,item)=>(acc[item.tipo]=(acc[item.tipo]??0)+1,acc),{});}
