// Exercício 23: Calcular duração
// Solução de referência: considere também testar casos inválidos.
export function resolver(inicio,fim){if(fim<inicio)throw new RangeError("intervalo negativo");return (fim-inicio)/1000;}
