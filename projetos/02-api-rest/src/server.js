import {criarApp} from './app.js';
const porta=Number(process.env.PORT??3000);
const servidor=criarApp();servidor.listen(porta,()=>console.log(`API em http://localhost:${porta}`));
for(const sinal of ['SIGINT','SIGTERM'])process.on(sinal,()=>servidor.close(()=>process.exit(0)));
