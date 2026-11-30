// Exercício 33: Limitar concorrência
// Solução de referência: considere também testar casos inválidos.
export function resolver(tarefas,limite){if(!Number.isInteger(limite)||limite<1)throw new RangeError("limite inválido");const lotes=[];for(let i=0;i<tarefas.length;i+=limite)lotes.push(tarefas.slice(i,i+limite));return lotes;}
