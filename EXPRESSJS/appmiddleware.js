const express = require('express');
const app = express();

//------------------------------------------------------------------
// Global middleware: logs every request
app.use((req, res, next) => {
    console.log(`[Global] ${req.method} ${req.url}`);
    console.log('this middleware run all endpoint');
    next();
});

// Route-specific middleware for /admin path
app.use('/admin', (req, res, next) => {
    console.log('this middleware run only admin endpoint');
    next();
});
//------------------------------------------------------------------
// Middleware inside a specific GET route
app.get('/dashboard', (req, res) => {
    res.send('Welcome to dashboard page');
});

app.get('/product', (req, res) => {
    res.send('Welcome to product page');
});

app.get('/student', (req, res) => {
    res.send('Welcome to student page');
});

app.get('/admin', (req, res) => {
    res.send('Welcome to admin page');
});
app.listen(3015, () => {
    console.log('Server is running on port 3015');
});