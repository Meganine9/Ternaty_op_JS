const prompt= require('prompt-sync')();
let age = parseInt(prompt("Enter an age"))
let res = age < 13 ? "Child" : age < 20 ? "Teen": age < 60 ? "Adult" : "Senior"
console.log ("This age is a " + res)
