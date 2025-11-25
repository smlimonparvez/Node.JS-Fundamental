const students = ['Limon', 'Parvez', 'Shawon', 'Sahil', 'kamrul'];
const x = 10;
const addTotal = (x, y) => {
    return x + y;
}

// module.exports = {
//     students,
//     x,
//     addTotal
// }

// you can add aliase name
module.exports = {
    studentsName: students,
    numValue: x,
    addFunction: addTotal
}

// IIFE  (Immediately Invoked Function Expression) concept
// (function (exports, require, module, __dirname, __filename) {
//     const students = ['Limon', 'Parvez', 'Shawon', 'Sahil', 'kamrul'];
//     const addTotal = (x, y) => {
//     const x = 10;
//     return x + y;
// }
// }) ();

