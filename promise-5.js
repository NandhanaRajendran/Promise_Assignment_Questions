const { reject } = require("promise");

function multiplication(num) {
    return new Promise((resolve,reject) => {
        num *=2;
        resolve(num);
    })
}

function addition(num) {
    return new Promise((resolve,reject)=> {
        num += 10;
        resolve(num);
    })
}

function division(num) {
    return new Promise((resolve,reject)=> {
        num/=2;
        console.log(`Final result : ${num}`);
        
        resolve(num);
    })
}

multiplication(5)
.then(addition)
.then(division)
.catch(err=> {
    console.log(err);
    
})