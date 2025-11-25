const student = require("./student");
// console.log(student.x); // give you undefine because expected export from student.js file
// console.log(student); //give you an empty object
// console.log(module); //give you full module system
// console.log(global); //same as window system but its only for node

console.log(student.numValue);