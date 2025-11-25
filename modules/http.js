const http = require("http");
// const server = http.createServer((req, res) => {
//     res.write('Nothing is found.');
//     res.end();
// });
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.write("Hello programmers!");
  } else if (req.url === "/about") {
    res.write("Welcome to about us page");
  } else {
    res.write("Nothing is found on this page");
  }
  res.end();
});
server.listen(3000);
console.log("Server listening on port 3000");
