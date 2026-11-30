console.log("A"); setTimeout(()=>console.log("timer"),0); Promise.resolve().then(()=>console.log("microtask")); console.log("B");
