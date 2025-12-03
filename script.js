// var a=10;
// console.log("The value of a is:"+a);

// var a=20;
// console.log("The new value of a is:"+a); // Re-decleration of variable 'a'

// a=30;
// console.log("The updated value of a is:"+a); // Re-assignment of variable 'a'

// let b=15;
// console.log("The value of b is:"+b);

// b=25;//Re-assigning 'b'
// console.log("The updated value of b is:"+b);

// //let b=35; 
// //error because let can't be re-declared

// //console.log("The new value of b is:"+b);

// const c=50;
// console.log("The value of c is:"+c);
// //const c=60;
// //c=80;
// //re-declaring or re-assigning 'c' will give error

let name ="Alice";
let age = 25;
let isStudent = true;
let x;
console.log("type of name:", typeof name); // string
console.log("type of age:", typeof age);// number
console.log("type of isStudent:", typeof isStudent); // boolean
console.log("type of x:", typeof x); // undefined

function g(){
    console.log("Hello, World!");
}
g();

let a=10;
let b=15;
let sum=a+b;
console.log("The sum is:"+sum);
a=20;

function greet(){
    console.log("Good Morning!");
}
greet();
function multiply(num1, num2){
    let multiply=num1*num2;
    console.log("The product is:"+multiply);
}

multiply(5,4);
multiply(6, 7);

const greeting=() =>{
    console.log("Good Evening!");
}
greeting();

const addition=(a,b) =>{
    return a+b;

}
let result=addition(7,8);
console.log("The addition result is:"+result);

let e=10;
let f=15;
let ad=e+f;
console.log("The add is :"+ad);
let c=20;
let d=25;
let results=c+d;
console.log("The result is:"+results);

function add(a,b){
    let add=a+b;
    console.log("The addition is:"+add);
}
add(12,13);
add(14, 15);
