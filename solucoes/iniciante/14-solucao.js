// Exercício 14: Contar ocorrências
// Solução de referência: considere também testar casos inválidos.
export function resolver(texto){return [...texto.replace(/\s/g,"")].reduce((a,c)=>(a[c]=(a[c]??0)+1,a),{});}
