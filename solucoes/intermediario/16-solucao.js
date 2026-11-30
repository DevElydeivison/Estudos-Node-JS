// Exercício 16: Ler JSON seguro
// Solução de referência: considere também testar casos inválidos.
export function resolver(texto){try{return {ok:true,value:JSON.parse(texto)};}catch{return {ok:false,error:"JSON inválido"};}}
