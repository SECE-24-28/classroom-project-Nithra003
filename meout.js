let myPromise=new Promise((resolve,reject)=>{
    let success=true;
    if(success){
        resolve("Take done successfully!");
    }
    else{
        reject("Task failed!");
    }
});
myPromise.then((message)=>console.log(message))
myPromise.catch((error)=>console.log("error"));
