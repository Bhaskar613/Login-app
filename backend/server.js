// Import required packages
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

// Create express app
const app = express();

// Middleware
app.use(cors()); // allow frontend to call backend
app.use(bodyParser.json()); // read JSON body

// Server Port
const PORT = 5000;


/*
Login API
POST /login

*/
app.get("/", (req, res) => {
  res.send("Backend server is running 🚀");
});

app.post("/login", (req, res) => {

    // Get username and password from request body
    const { username, password } = req.body;

    // Validate credentials
    if (username === "admin" && password === "admin") {

        // Successful login
        res.status(200).json({
            message: "Login successful"
        });

    } else {

        // Invalid login
        res.status(401).json({
            message: "Invalid username or password"
        });
    }

});


// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});