// Exercício 30: Extrair extensão
// Solução de referência: considere também testar casos inválidos.
import {extname} from "node:path"; export function resolver(arquivo){return extname(arquivo).toLowerCase();}
