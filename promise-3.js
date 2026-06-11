const { reject } = require("promise");

function ageValidator(age) {
    return new Promise((resolve,reject)=> {
        if(age>=18) {
            resolve(`Valid: Age(${age}) is or above 18`)
        } else {
            reject(`Invalid: Age(${age}) is below 18`)
        }
    })
}

ageValidator(18)
.then(message => {
    console.log(message);
    
}).catch(err=> {
    console.log(err);
    
})