const { reject, resolve } = require("promise");

function evenChecker(num) {
    return new Promise((resolve,reject)=>{
        if(num%2 == 0) {
            resolve(`${num} is an even number`);
        } else {
            reject(`${num} is an odd number`)
        }
    })
}

evenChecker(5)
.then(message => {
    console.log(message);
    
}).catch(err => {
    console.log(err);
    
})