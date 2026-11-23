
const express = require('express');
const app = express();

app.use(express.json());

// Sample users
let users = [
    { id: 1, name: 'Ganesh', age: 30 },
    { id: 2, name: 'Prabhakar', age: 25 }
];

// GET API - View latest users
app.get('/users', (req, res) => {
    res.status(200).json(users);
});

// PATCH API - Update user
app.patch('/users', (req, res) => {
    const { id, name, age } = req.body;

    // Validate ID
    if (id === undefined || id === null) {
        return res.status(400).json({
            message: 'User id is required'
        });
    }

    // Find user
    const user = users.find(u => u.id === Number(id));

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    // Update provided fields
    if (name !== undefined) {
        user.name = name;
    }

    if (age !== undefined) {
        const parsedAge = Number(age);

        if (!Number.isFinite(parsedAge) || parsedAge < 0) {
            return res.status(400).json({
                message: 'Age must be a valid non-negative number'
            });
        }

        user.age = parsedAge;
    }

    // Send updated user
    res.status(200).json({
        message: 'User updated successfully',
        user: user
    });
});

// Start server
app.listen(3003, () => {
    console.log('Server running at http://localhost:3003');
});
