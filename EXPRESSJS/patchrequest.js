const express = require('express');
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// Sample users
let users = [
    { id: 1, name: 'Ganesh', age: 30 },
    { id: 2, name: 'Prabhakar', age: 25 }
];

// PATCH API
app.patch('/users', (req, res) => {
    const { id, name, age } = req.body;

    // Validate user ID
    if (id === undefined || id === null) {
        return res.status(400).json({
            message: 'User id is required in the body'
        });
    }

    // Find user
    const user = users.find(u => u.id === Number(id));
    console.log(users)

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    // Update only the fields provided
    if (name !== undefined) {
        user.name = name;
    }

    if (age !== undefined) {
        user.age = Number(age);
    }
    console.log(users);

    // Send response
    res.status(200).json({
        message: 'User updated successfully',
        user: user
    });
});

// Start server
app.listen(3002, () => {
    console.log('Server running at http://localhost:3002');
});