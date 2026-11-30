// Exercício 31: Hash SHA-256
// Solução de referência: considere também testar casos inválidos.
import {createHash} from "node:crypto"; export function resolver(texto){return createHash("sha256").update(texto).digest("hex");}
