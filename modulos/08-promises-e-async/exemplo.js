const tarefas=[Promise.resolve(2),Promise.resolve(3)]; console.log((await Promise.all(tarefas)).reduce((a,b)=>a+b,0));
