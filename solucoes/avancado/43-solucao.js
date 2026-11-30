// Exercício 43: Controlar versão
// Solução de referência: considere também testar casos inválidos.
export function resolver(atual,alteracao,versao){if(atual.versao!==versao)return {ok:false,erro:"conflito"};return {ok:true,valor:{...atual,...alteracao,versao:versao+1}};}
