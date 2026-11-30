// Exercício 36: Validar path relativo
// Solução de referência: considere também testar casos inválidos.
import {isAbsolute,normalize,sep} from "node:path"; export function resolver(p){if(typeof p!=="string"||!p||isAbsolute(p)||p.includes("\\"))return false;const n=normalize(p);return n!==".."&&!n.startsWith(".."+sep);}
