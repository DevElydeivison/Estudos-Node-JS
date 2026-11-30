// Exercício 42: Parse de CSV simples
// Solução de referência: considere também testar casos inválidos.
export function resolver(csv){const [cab,...linhas]=csv.trim().split(/\r?\n/).map(l=>l.split(","));return linhas.map(l=>Object.fromEntries(cab.map((c,i)=>[c,l[i]])));}
