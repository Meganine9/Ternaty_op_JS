const prompt= require('prompt-sync')();
let day = prompt("Enter a Day   ")



let result = (day ==="Sunday" || day==="Saturday") ? "Weekend" : "Weekday";

console.log("The day is  " + result);