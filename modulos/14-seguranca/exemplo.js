import {resolve,sep} from "node:path"; const base=resolve("dados"); const candidato=resolve(base,"arquivo.txt"); console.log(candidato.startsWith(base+sep));
