import {createServer} from 'node:http';
export function criarApp(){
 const tarefas=new Map();let proximoId=1;
 const responder=(res,status,dados)=>{res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});res.end(JSON.stringify(dados));};
 async function corpo(req){let texto='';for await(const bloco of req){texto+=bloco;if(Buffer.byteLength(texto)>16_384){const erro=new Error('Payload muito grande');erro.status=413;throw erro;}}try{return JSON.parse(texto);}catch{const erro=new Error('JSON inválido');erro.status=400;throw erro;}}
 return createServer(async(req,res)=>{
  try{
   const url=new URL(req.url,'http://localhost');const caminho=url.pathname;const metodo=req.method;
   if(caminho==='/health'&&metodo==='GET')return responder(res,200,{status:'ok'});
   if(caminho==='/tarefas'&&metodo==='GET')return responder(res,200,{data:[...tarefas.values()]});
   if(caminho==='/tarefas'&&metodo==='POST'){
    const entrada=await corpo(req);if(typeof entrada?.titulo!=='string'||entrada.titulo.trim().length<3)return responder(res,400,{erro:'Título inválido (mínimo 3 caracteres)'});
    const tarefa={id:proximoId++,titulo:entrada.titulo.trim(),concluida:false};tarefas.set(tarefa.id,tarefa);return responder(res,201,{data:tarefa});
   }
   const match=/^\/tarefas\/(\d+)$/.exec(caminho);
   if(match){const id=Number(match[1]),tarefa=tarefas.get(id);if(!tarefa)return responder(res,404,{erro:'Tarefa não encontrada'});
    if(metodo==='GET')return responder(res,200,{data:tarefa});
    if(metodo==='PATCH'){const entrada=await corpo(req);if(typeof entrada?.concluida!=='boolean')return responder(res,400,{erro:'concluida deve ser boolean'});const atualizada={...tarefa,concluida:entrada.concluida};tarefas.set(id,atualizada);return responder(res,200,{data:atualizada});}
    if(metodo==='DELETE'){tarefas.delete(id);res.writeHead(204);return res.end();}
    return responder(res,405,{erro:'Método não permitido'});
   }
   return responder(res,404,{erro:'Rota não encontrada'});
  }catch(e){return responder(res,e.status??500,{erro:e.status?e.message:'Erro interno'});}
 });
}
