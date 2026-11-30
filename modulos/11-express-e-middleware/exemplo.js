const middleware=(fn)=>async(req)=>{console.log("início"); const r=await fn(req); console.log("fim"); return r;}; console.log(await middleware(async x=>x*2)(3));
