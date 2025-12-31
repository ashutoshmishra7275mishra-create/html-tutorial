// let firstPromise=new Promise((resolve,reject)=>{
//     console.log("Ashutosh");
//     resolve(1001);
// });



//first tarika
// function sayMyName(){
//     console.log("My Name is Ashutosh");
// }
// setTimeout(sayMyName , 10000)


// second tarika
// let firstPromise=new Promise((resolve,reject)=>{
// setTimeout(function sayMyName(){
//     console.log("My Name is Ashutosh");
// },10000);
// // return 1;
// resolve (1);
// });


//then
// let promise1=new Promise((resolve,reject)=>{
//     let success=true;
//     if(success){
//         resolve("Promise Fullfilled");
//     }else{
//         reject("Promise Rejected");
//     }
// });
// promise1.then((message)=>{
//     console.log("message is "+message);
// }).catch((error)=>{
//     console.log("Error:"+error);
// })




//multiplePromise
let promise1=new Promise((resolve,reject)=>{
    setTimeout(resolve,1000,"First");
})
let promise2=new Promise((resolve,reject)=>{
    setTimeout(resolve,2000,"Second");
})
let promise3=new Promise((resolve,reject)=>{
    setTimeout(resolve,4000,"Third");
})
Promise.all([promise3,promise2,promise1])
.then((values)=>{
    console.log(values);
})