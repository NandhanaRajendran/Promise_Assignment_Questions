const { reject } = require("promise");

function randomResolve() {
    return new Promise((resolve,reject)=> {
        let randomNumber = Math.random();
        if(randomNumber >0.5) {
            resolve(`Task Completed successfully`)
        } else {
            reject(`Task Failed`)
        }
    })
}


randomResolve()
.then(message=> {
    console.log(message);
    
})
.catch(message=> {
    console.log(message);
    
})