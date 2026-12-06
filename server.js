const http = require("http");

const server = http.createServer((req, res) => {
    console.log(req.method, req.url);

    if (req.url === "/") {
        res.statusCode = 200;
        res.end("Welcome to my website - Nodemon Test");
    }
    else if (req.url === "/about") {
        res.statusCode = 200;
        res.end("About Us");
    }
    else if (req.url === "/contact") {
        res.statusCode = 200;
        res.end("Contact Us");
    }
    else if (req.url === "/api/info") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");

        const info = {
            course: "IT321 Web Technologies",
            lab: 5,
            time: new Date().toISOString()
        };

        res.end(JSON.stringify(info));
    }
    else {
        res.statusCode = 404;
        res.end("404 - Page Not Found");
    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});