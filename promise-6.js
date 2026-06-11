const { resolve, reject } = require("promise");

const promiseOne = ()=> {
    return new Promise((resolve,reject)=> {
        setTimeout(()=> {
            resolve('First Promise');
            
        },1000)
    })
}

const promiseTwo = ()=> {
    return new Promise((resolve,reject)=> {
        setTimeout(()=> {
            resolve('Second Promise')
        },2000)
    })
}

const PromiseThree = ()=> {
    return new Promise((resolve,reject)=> {

        setTimeout(()=> {

            resolve('3rd Promise')
        },3000)
    })
}

Promise.all([promiseOne(),promiseTwo(),PromiseThree()])
.then(results=> {
    console.log(results);
    
}).catch(err=> {
    console.log(err);
    
})