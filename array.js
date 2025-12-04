let students=["Anu" ,"Ravi","Sita","mona"];

console.log(students[0]);
console.log(students[1]);
console.log(students[2]);
console.log(students[3]);

for(let i=0;i<students.length;i++){
    console.log(students[i]);
}

let a=["apple","banana","grapes","mango"];
a.push("1");

console.log(a);
a.pop(1);
console.log(a);


a.unshift("kiwi","orange");
console.log(a);
a.shift();
console.log(a);
a.shift();
console.log(a);
a.unshift("Nithra", "o");
console.log(a);

let y=[10,20,30,40,50];
console.log(y.length);

let z=["A","B","C","D","E"];
console.log(z.includes("E"))

let x=["A","B","C","D","E"];
console.log(x.includes("9"));

let arr=[10,20,30,40,50];
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}

//ForEach loop
// take each value one by one and print
//not return new array

let arr1=[100,200,300,400,500];
arr1.forEach((array=>{
    console.log(array);
}));

let mark=[45,67,89];
mark.forEach(marks=>{
    console.log("marks:"+marks);
});

//map method
//take each value one by one,do some operation and return new array
let mark1=[45,67,8];
let newmark=mark1.map(marks=>marks+10);
console.log("Newmark:" +newmark);

//filter method
//All matching values

let mark2=[45,67,89,34,23,78,90];
let newmark1=mark2.filter(marks=>marks>50);
console.log("newmark:1"+newmark1);


//find method
//1st matching values
let mark3=[45,67,89,34,23,78,90];
let newmark2=mark3.find(marks=>marks>50);
console.log("newmark2:"+newmark2);
