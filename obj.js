let user={
    name:"Nithra",
    age:18,


}
user.city="Bangalore";
console.log(Object.keys(user));
console.log(Object.values(user));
user.age=19;
user.city="Chennai";
console.log(user);
delete user.city;
console.log(user);