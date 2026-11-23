const express = require('express');
const app = express();

// Route that triggers an error intentionally
app.get('/cause-error', (req, res, next) => {
    const error = new Error('Something went wrong');
    next(error); // Pass the error to the error-handling middleware
});

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to the home page!');
});

// Error-handling middleware (MUST be at the end)
app.use((err, req, res, next) => {
    console.error('Error caught by middleware:', err.message);
    res.status(500).send(`Server error: ${err.message}`);
});

// Start the server
app.listen(3025, () => {
    console.log('Server running on http://localhost:3025');
});