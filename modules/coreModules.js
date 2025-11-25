const path = require("path");
const os = require("os");
const fs = require("fs");

// path
const myPath =
  "C:/Full Stack Dev Engineer/02. Level 2/02. Practice Project/Node JS/coreModules.js";
console.log("\n" + "-".repeat(60) + "\n");
console.log("File Name:", __filename);
console.log("Directory Name:", __dirname);
console.log("\n" + "-".repeat(60) + "\n");
console.log("Base Name:", path.basename(myPath));
console.log("Directory Name:", path.dirname(myPath));
//console.log(path.filename(myPath)); // file name is not a function that it gives error
console.log("Extension Name:", path.extname(myPath));
console.log("\n" + "-".repeat(60) + "\n");
console.log(path.parse(myPath));

// os
console.log("\n" + "-".repeat(60) + "\n");
console.log("Arch:", os.arch());
console.log(
  "Total Memory:",
  (os.totalmem() / 1024 / 1024 / 1024).toFixed(2),
  "GB"
);
console.log(
  "Free Memory:",
  (os.freemem() / 1024 / 1024 / 1024).toFixed(2),
  "GB"
);
// console.log('CPU:', os.cpus());
console.log("Total Core:", os.cpus().length);
console.log("Model:", os.cpus()[0].model);
console.log("Speed:", os.cpus()[0].speed);
console.log("Platform:", os.platform());
// console.log('Userinfo:', os.userInfo());

// fs
console.log("\n" + "-".repeat(60) + "\n");
fs.writeFileSync("test.text", "Hello programmers");
// create new file and remove previous file so if you want to keep booth files use appendFiles
// fs.writeFileSync('test.text', 'How are you');
fs.appendFileSync("test.text", " How are you?");
fs.appendFileSync("test.text", "\nWhat are you doing now?");
const data = fs.readFileSync("test.text");
console.log(data.toString());

// async way
console.log("\n" + "-".repeat(60) + "\n");
fs.readFile("test.text", (err, data) => {
    if(err){
        console.log(err.message);
    }
    console.log(data.toString());
});
console.log("Hello, are ok?");