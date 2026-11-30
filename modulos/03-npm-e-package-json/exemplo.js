import { readFileSync } from "node:fs"; console.log(JSON.parse(readFileSync(new URL("../../package.json", import.meta.url))).name);
