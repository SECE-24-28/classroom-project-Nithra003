//function declaration

function greet(){
    console.log("Hello, World!");
}
greet();

//function expression
let greet1=function(){
    console.log("Hello!");
}
greet1();

//arrow function
let greet2=()=>{
    console.log("Hello, World!");
}
greet2();

//function with parameters
function add(a,b){
    return a+b;
}
console.log(add(5,10));
console.log(add(15, 20, 15));
console.log(add(5));

const add1=(a,b)=>{
    return a+b;
};
console.log(add1(20,30));


// const sum=(c,d)=>{
//     return c+d;
// };
// let result sum=(20,30);
// console.log(result);

//function with default parameters
function multiply(a,b=2){
    return a*b;
}
console.log(multiply(5,3));
console.log(multiply(5));
