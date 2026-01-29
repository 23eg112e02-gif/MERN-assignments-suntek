let dob = new Date(2005,4,5);
let today = new Date();
let age = today.getFullYear() - dob.getFullYear();
console.log("Age is:", age);