const { resolve, reject } = require("promise");

function orderPlacement() {
    return new Promise((resolve,reject)=> {
        resolve('Order Placed')
    })
}

function paymentProcessing() {
    return new Promise((resolve,reject)=> {
        resolve('Payemnt is processing')
    })
}

function orderShipping() {
    return new Promise((resolve,reject)=> {
        resolve('Order shipped')
    })
}

function orderDelivery() {
    return new Promise((resolve,reject)=> {
        resolve('Order delivered')
    })
}

orderPlacement()
.then(message=> {
    console.log(message);
    return paymentProcessing();
})
.then(message=> {
    console.log(message);
    return orderShipping();
})
.then(message=> {
    console.log(message);
    return orderDelivery();
})
.then(message=> {
    console.log(message);
    
})
.catch(err=> {
    console.log(err);
    
})