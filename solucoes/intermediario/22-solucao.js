// Exercício 22: Validar tarefa
// Solução de referência: considere também testar casos inválidos.
export function resolver(t){return typeof t?.titulo==="string"&&t.titulo.trim().length>=3&&["baixa","media","alta"].includes(t.prioridade);}
