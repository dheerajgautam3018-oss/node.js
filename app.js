
const path = require("path")
const fs = require("fs");

if (!fs.existsSync("notes.txt")) {
    fs.writeFileSync("notes.txt", "This file is created by Node.js");
}

const data = fs.readFileSync("notes.txt", "utf8");
console.log(data);

// Path
const filepath = path.join(__dirname, "data", "hello.txt");
console.log(filepath);

// OS
const user = os.userInfo();
console.log(user);

// HTTP Server
const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.writeHead(200, {
            "Content-Type": "text/html"
        });

        res.end(`
            <h1 style="color: navy">Hello, World!</h1>
            <p>This is a simple Node.js server.</p>
            <p>My name is Dheeraj</p>
        `);
    }
});

server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});



const students = [
  { id: 4, name: 'Hari', age: 23 }
];

const http = require('http');
require('dotenv').config();
const process = require('process');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/api/students') {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(
      JSON.stringify(students)
    );
  }
});

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});


