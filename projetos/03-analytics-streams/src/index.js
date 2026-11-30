import {fileURLToPath} from 'node:url';
import {analisar} from './analytics.js';
const arquivo=process.argv[2]??fileURLToPath(new URL('../dados/vendas.csv',import.meta.url));
try{console.log(JSON.stringify(await analisar(arquivo),null,2));}catch(e){console.error(e.message);process.exitCode=1;}
