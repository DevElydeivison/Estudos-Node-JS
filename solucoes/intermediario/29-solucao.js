// Exercício 29: Calcular percentil
// Solução de referência: considere também testar casos inválidos.
export function resolver(valores){if(!valores.length)return null;const a=[...valores].sort((x,y)=>x-y);const m=Math.floor(a.length/2);return a.length%2?a[m]:(a[m-1]+a[m])/2;}
