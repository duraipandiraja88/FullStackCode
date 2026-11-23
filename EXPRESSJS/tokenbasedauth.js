const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
const port = 3925;

const SECRET_KEY = "AUTH";

app.use(express.json());

// Middleware to check token
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
}

// Protected route
app.get('/protected', authenticateToken, (req, res) => {
    res.send(`Hello ${req.user.name}, welcome to the protected route!`);
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});