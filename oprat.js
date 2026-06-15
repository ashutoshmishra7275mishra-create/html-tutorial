// let result=2**3;
// console.log(result);

// function abcd(...val){
//     console.log(val)
// }
// abcd(1,2,3,4,5,6)


// //first class funcs -> functio ko valur ki tarah treat kro

// function abcd(val){
//     val();
// }
// abcd(function (){
//     console.log("hey");
// });



// let a=12;
// function abcd(){
//     console.log("hehey");
// }
// function hui(){
//     a++;
// }\



// //imediately and invoke
// (function(){      //imideately
//     console.log("heyyy");  //invoke
// })();



//hoisting
// abcd();
// function abcd(){
//     console.log("heyy");
// }



// //arrow funtion
// let multiply=(a, b) => {
//     return a*b;
// };
// console.log("hii")





//Pass a function into another function and execute it inside.

// function abcd(val){
//     val();
// }
// abcd(function () {
//     console.log("hey");
// });


//write a BMI Calculator
// function bmi(wt,ht){
//     return wt/(ht*ht);
// }
// console.log(bmi(69,1.7).toFixed(2));



// //discont calc
// function discountCalculator(discount){
//     return function (price){
//         return price-price*(discount/100);
//     };
// }
// // let discounter=discountCalculator(10);
// // console.log(discounter(200));
// let ten=discountCalculator(10);
// let twenty=discountCalculator(20);
// console.log(ten(1200));
// console.log(twenty(1200));





//counter
// function counter(){
//     let count=0;
//     return function(){
//         count++;
//         return count;
//     };
// }
// let c=counter();
// console.log(c());
// console.log(c());
// console.log(c());
// let d=counter();
// console.log(d());
// console.log(c());





//slice
// let arr=[1,2,3,4,5];
// // arr.splice(2, 1);
// let newarr=arr.slice(0, 3);
// console.log(newarr);




//forEach
// let arr=[11,62,3,4,25];
// arr.forEach(function(val){
//     console.log(val+5);
// });




//map-use tb krna hai jb aap ko new arr bnana hai
// let arr=[11,62,3,4,25];
// let newarr=arr.map(function(val){
//     // return 12;
//     if(val>4)return true;
// });
// console.log(newarr);




// let arr=[1,2,3,4,5,6];
// let ans=arr.reduce(function(accumulator,val){
//     return accumulator+val;
// },0);
// console.log(ans);



// let arr=[1,2,3,4,5,6,7,8,9];
// let arr2=[...arr];
// console.log(arr2);



// let fruits=["Apple","Banana"];
// fruits.push("Mango");
// fruits.unshift("Pineapple");
// console.log(fruits);


let a=[1,2,3,4];
let b=[3,4,6];
let c=[...a,...b];
console.log(c);