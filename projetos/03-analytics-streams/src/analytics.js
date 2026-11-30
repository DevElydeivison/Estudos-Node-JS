import {createReadStream} from 'node:fs';
import {createInterface} from 'node:readline';
export async function analisar(arquivo){const totais={};let linhas=0;const rl=createInterface({input:createReadStream(arquivo),crlfDelay:Infinity});let cabecalho=true;
for await(const linha of rl){if(cabecalho){if(linha.trim()!=='categoria,valor')throw new Error('Cabeçalho inválido');cabecalho=false;continue;}if(!linha.trim())continue;const campos=linha.split(',');if(campos.length!==2)throw new Error(`Linha inválida: ${linha}`);const [categoria,valorTexto]=campos;const valor=Number(valorTexto);if(!categoria||!Number.isFinite(valor)||valor<0||valorTexto.trim()==='')throw new Error(`Valor inválido: ${linha}`);totais[categoria]=Math.round(((totais[categoria]??0)+valor)*100)/100;linhas++;}
return {linhas,totais};}
