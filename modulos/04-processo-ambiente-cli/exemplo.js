const args=process.argv.slice(2); console.log({args,ambiente:process.env.NODE_ENV??"development"});
