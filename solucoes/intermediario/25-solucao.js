// Exercício 25: Busca textual
// Solução de referência: considere também testar casos inválidos.
export function resolver(itens,termo){const q=termo.toLocaleLowerCase("pt-BR");return itens.filter(x=>x.nome.toLocaleLowerCase("pt-BR").includes(q));}
