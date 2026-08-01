const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const usersFile = "./data/users.json";
const questionsFile = "./data/programming.json";

// Home Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Register User
app.post("/register", (req, res) => {

    const { name, email, username, password } = req.body;

    let users = [];

    if (fs.existsSync(usersFile)) {
        users = JSON.parse(fs.readFileSync(usersFile));
    }

    const exists = users.find(user => user.username === username);

    if (exists) {
        return res.status(400).json({
            message: "Username already exists!"
        });
    }

    users.push({
        name,
        email,
        username,
        password
    });

    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));

    res.json({
        message: "Registration Successful!"
    });

});

// Login
app.post("/login", (req, res) => {

    const { username, password } = req.body;

    let users = [];

    if (fs.existsSync(usersFile)) {
        users = JSON.parse(fs.readFileSync(usersFile));
    }

    const user = users.find(
        u => u.username === username && u.password === password
    );

    if (!user) {
        return res.status(401).json({
            message: "Invalid Username or Password!"
        });
    }

    res.json({
        message: "Login Successful!"
    });

});

// Search Question
app.post("/search", (req, res) => {

    const { question } = req.body;

    let questions = [];

    if (fs.existsSync(questionsFile)) {
        questions = JSON.parse(fs.readFileSync(questionsFile));
    }

    const result = questions.find(
        q => q.question.toLowerCase().includes(question.toLowerCase())
    );

    if (!result) {
        return res.json({
            answer: "Sorry! Question not found."
        });
    }

    res.json({
        answer: result.answer
    });

});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});