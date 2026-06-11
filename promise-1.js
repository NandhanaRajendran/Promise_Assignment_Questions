function delay(ms) {
    return new Promise((resolve,reject)=> {

        setTimeout(()=>{

            resolve(`Promise resovled after ${ms} milliseconds`)
        },ms)
    })
}

delay(3000)
.then((message)=> {
    console.log(message);
    
}).catch(err=> {

    console.log("Error occured"+err);
    
})