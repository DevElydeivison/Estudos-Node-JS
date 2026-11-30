// Exercício 41: Gerar ETag simples
// Solução de referência: considere também testar casos inválidos.
import {createHash} from "node:crypto"; export function resolver(dados){return `"${createHash("sha256").update(JSON.stringify(dados)).digest("hex")}"`;}
