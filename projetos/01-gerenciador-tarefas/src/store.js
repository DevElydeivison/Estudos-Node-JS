import {readFile,writeFile,mkdir,rename} from 'node:fs/promises';
import {dirname} from 'node:path';
export async function carregar(caminho){try{return JSON.parse(await readFile(caminho,'utf8'));}catch(e){if(e.code==='ENOENT')return [];throw e;}}
export async function salvar(caminho,dados){await mkdir(dirname(caminho),{recursive:true});const temp=caminho+'.tmp';await writeFile(temp,JSON.stringify(dados,null,2));await rename(temp,caminho);}
export function adicionar(tarefas,titulo){if(typeof titulo!=='string'||titulo.trim().length<3)throw new Error('Título deve ter pelo menos 3 caracteres');return [...tarefas,{id:Math.max(0,...tarefas.map(t=>t.id))+1,titulo:titulo.trim(),concluida:false}];}
export function concluir(tarefas,id){if(!tarefas.some(t=>t.id===id))throw new Error('Tarefa não encontrada');return tarefas.map(t=>t.id===id?{...t,concluida:true}:t);}
export function excluir(tarefas,id){if(!tarefas.some(t=>t.id===id))throw new Error('Tarefa não encontrada');return tarefas.filter(t=>t.id!==id);}
