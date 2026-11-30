// Exercício 08: Criar slug
// Solução de referência: considere também testar casos inválidos.
export function resolver(titulo){return titulo.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}
