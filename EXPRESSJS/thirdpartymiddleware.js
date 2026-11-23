const express = require('express');
const morgan = require('morgan');
const app = express();

app.use(morgan('dev'));

// STEP 1: Create a router
const authMiddleware = express.Router();

const studentMiddleware = express.Router();


// STEP 2: Router-level middleware
authMiddleware.use((req, res, next) => {
    console.log('User authenticated');

    if (req.method) {
        // Some middleware logic
    }

    next();
});

studentMiddleware.use((req, res, next) => {
    console.log('Authetication to student only');

    if (req.method) {
        // Some middleware logic
    }

    next();
});

// STEP 3: Connect router to the main app
app.use('/admin', authMiddleware);
app.use('/student', studentMiddleware);
app.use(express.json());



// ADMIN DEPARTMENT ROUTE
authMiddleware.get('/number', (req, res) => {
    res.send('Welcome to the Admin Department');
});

// ADMIN SETTINGS ROUTE
authMiddleware.get('/settings', (req, res) => {
    res.send('Welcome to the Admin Settings');
});


// USER PROFILE ROUTE
app.get('/profile', (req, res) => {
    res.send('User Profile');
});

// USER ROLE ROUTE
app.get('/role', (req, res) => {
    res.send('User Role');
});

// ADMIN HOME ROUTE
app.get('/admin', (req, res) => {
    res.send('Welcome to admin page');
});

// ADMIN SETTINGS ROUTE
studentMiddleware.get('/settings', (req, res) => {
    res.send('Welcome to the Admin Settings');
});


app.listen(3016, () => {
    console.log('Server is running on port 3016');
});
