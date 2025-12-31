//obj
// let obj={
//     age:20,
//     wt:50,
//     ht:5.6,
// };
// console.log(obj);
// obj.color;
// obj.age;
// console.log(obj);



//cloning
let src={
    age:20,
    wt:50,
    ht:5.6,
};
//spread cloning
// let dest={...src};
// console.log("src",src);
// console.log("dest",dest);




//assign cloning
// let dest=Object.assign({},src);
// console.log("src",src);
// console.log("dest",dest);




//iteration cloning
let dest={};
for(let key in src){
    // console.log(key);
    let newKey=key;
    let newValue=src[key];
    dest[newKey]=newValue;
}
src.age=90;
console.log("src",src);
console.log("dest",dest);