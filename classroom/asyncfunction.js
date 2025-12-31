// async function getData(){
//     setTimeout(function(){
//         console.log("I an inside set Timeout block");
//     },3000);
// }
// getData();


//fetch Api
// async function getData(){
//     //get request-async
//     let response=await fetch('https://jsonplaceholder.typicode.com/posts');
//     //parse json-async
//     let data =await response.json();
//     console.log(data);
// }
// getData();


//Closures
function outerFunction(){
    let name="Ashutosh";
    function innnerFunction(){
        // let name="Mishra"
        console.log(name);
    }
    innnerFunction();
}
outerFunction();