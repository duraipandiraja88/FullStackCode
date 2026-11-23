//generate beginner level express js code for third party middleware with router level middleware and app level middleware with 2 routers for admin and student with 2 routes for each router and 2 routes for app level middleware
const express = require('express');
const morgan = require('morgan');
const app = express();  
app.use(morgan('dev'));

// STEP 1: Create a router
const authMiddleware = express.Router();
const studentMiddleware = express.Router();
app.use(express.json());

// STEP 2: Router-level middleware
authMiddleware.use((req, res, next) => {
    console.log('User authenticated');  
    app.use((req, res, next) => {
        console.log('App level middleware');
        next();
    });
    next();
});

studentMiddleware.use((req, res, next) => {
    console.log('Authentication to student only');  
    app.use((req, res, next) => {
        console.log('App level middleware');
        next();
    });
    next();
}); 