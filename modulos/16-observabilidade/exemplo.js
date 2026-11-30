const inicio=performance.now(); await Promise.resolve(); console.log(JSON.stringify({evento:"operacao",duracaoMs:+(performance.now()-inicio).toFixed(2)}));
