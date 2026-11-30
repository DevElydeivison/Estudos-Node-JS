import {fileURLToPath} from 'node:url';
import {carregar,salvar,adicionar,concluir,excluir} from './store.js';
const caminho=fileURLToPath(new URL('../data/tarefas.json',import.meta.url));
const [acao,...args]=process.argv.slice(2);
try{
 let tarefas=await carregar(caminho);
 if(acao==='adicionar')tarefas=adicionar(tarefas,args.join(' '));
 else if(acao==='concluir')tarefas=concluir(tarefas,Number(args[0]));
 else if(acao==='excluir')tarefas=excluir(tarefas,Number(args[0]));
 else if(acao!=='listar')throw new Error('Use: adicionar <título> | listar | concluir <id> | excluir <id>');
 if(acao!=='listar')await salvar(caminho,tarefas);
 console.table(tarefas);
}catch(e){console.error('Erro:',e.message);process.exitCode=1;}
