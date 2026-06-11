const { reject } = require("promise");

function login(username,password) {
    let preUsername = 'Nandhana';
    let prePassword = '1234';

    return new Promise((resolve,reject)=> {

        if(username == preUsername && password == prePassword) {
            resolve(`Login successful`);
        } else {
            reject(`Invalid credentials`)
        }

    })

}

login('Nandhana','1234')
.then(message => {
    console.log(message);
    
}).catch(err=> {
    console.log(err);
    
})