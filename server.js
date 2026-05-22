const http = require("http");

// Sample User Data
const users = [

    {
        id: 1,
        name: "Amresh Bhuyan",
        age: 22,
        course: "Full Stack Web Development"
    },

    {
        id: 2,
        name: "Rahul Kumar",
        age: 21,
        course: "Frontend Development"
    },

    {
        id: 3,
        name: "Priya Sharma",
        age: 20,
        course: "Backend Development"
    }

];

const server = http.createServer((req, res) => {

    // JSON Header
    res.writeHead(200, {
        "Content-Type": "application/json"
    });

    // Home Route
    if (req.url === "/") {

        const data = {
            message: "Welcome to User API"
        };

        res.end(JSON.stringify(data, null, 2));
    }

    // All Users Route
    else if (req.url === "/api/users") {

        res.end(JSON.stringify(users, null, 2));
    }

    // Single User Route
    else if (req.url === "/api/user/1") {

        res.end(JSON.stringify(users[0], null, 2));
    }

    else if (req.url === "/api/user/2") {

        res.end(JSON.stringify(users[1], null, 2));
    }

    else if (req.url === "/api/user/3") {

        res.end(JSON.stringify(users[2], null, 2));
    }

    // 404 Route
    else {

        const error = {
            message: "API Route Not Found"
        };

        res.end(JSON.stringify(error, null, 2));
    }

});

// Server Start
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});