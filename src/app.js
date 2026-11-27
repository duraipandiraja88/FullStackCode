// Importing necessary libraries and modules
const express = require('express');
const cors = require('cors');
const app = express();
const basicAuth = require("express-basic-auth");
const Common = require('./utils/commons');
const EndPoint = require('./utils/endpoint')

// Creating objects of the utility classes
const commons = new Common();
const endpoint = new EndPoint()

// Importing route handlers for different entities
const userRouter = require('./routes/user.routes');
const assetRouter = require('./routes/assets.routes');


// Using middlewares
app.use(cors());
app.use(express.json());

// Setting up Basic Authentication with a predefined username and password 
app.use(basicAuth({
  users: { "admin": "password1234" },
  unauthorizedResponse: commons.generateOutput(null, 401, "Basic authentication failed, incorrect username or password")
}))

// Registering routes for different entities with their respective base URLs from the endpoint module
app.use(endpoint?.ASSET_BASE_URL,assetRouter);
app.use(endpoint?.USER_BASE_URL, userRouter);
// Global error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Exporting the app to be used in the server setup
module.exports = app;
