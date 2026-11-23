const express = require('express');
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// Sample users
let users = [];

// POST API to add a new user
app.post('/users', (req, res) => {
    const newUser = req.body;
    
    console.log("11111111111111111", req.method);
    console.log("222222222222", req.body);


    // Validate user details
    if (!newUser.name || !newUser.age || !newUser.email) {
        return res.status(400).json({
            error: 'Name, age, and email are required'
        });
    }

    // Generate a unique ID
    newUser.id = users.length + 1;

    // Add user to the array
    users.push(newUser);
    console.log(newUser);
    console.log(users);
    //console.log(req);
    // Send response
    res.status(201).json({
        message: 'User added successfully',
        user: newUser
    });
});

// Start server
app.listen(3010, () => {
    console.log('Server running at http://localhost:3010');
});