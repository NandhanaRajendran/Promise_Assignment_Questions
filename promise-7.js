const { resolve, reject } = require("promise");

const promiseOne = ()=> {
    return new Promise((resolve,reject)=> {
        setTimeout(()=> {
            resolve('First Promise');
            
        },3000)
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
        },1000)
    })
}

Promise.race([promiseOne(),promiseTwo(),PromiseThree()])
.then(result=> {
    console.log(result);
    
}).catch(err=> {
    console.log(err);
    
})