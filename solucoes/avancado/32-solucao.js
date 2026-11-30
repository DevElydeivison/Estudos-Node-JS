// Exercício 32: Comparar tempo constante
// Solução de referência: considere também testar casos inválidos.
import {timingSafeEqual} from "node:crypto"; export function resolver(a,b){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
