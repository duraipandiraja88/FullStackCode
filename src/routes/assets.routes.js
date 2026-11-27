//Importing necessary libraries and modules
const express = require('express');
const router = express.Router();
const assetController = require('../controllers/asset.controller');
const endpoints = require('../utils/endpoint');

//Creating object of the utitlity classes
const endpoint = new endpoints();

//Defining the route for creating an asset
router.post(endpoint?.ASSET_CREATE, assetController.createAsset);
//Defining the route for read an asset
router.post(endpoint?.ASSET_READ, assetController.readasset);
//Defining the route for update an asset
router.post(endpoint?.ASSET_UPDATE, assetController.updateAsset);
//Defining the route for DELETE an asset
router.delete(endpoint?.ASSET_DELETE, assetController.deleteAsset);
//Defining the route for METRIC an asset
router.get(endpoint?.ASSET_METRIC, assetController.metricAsset);


//exporting the router to be used in the app
module.exports = router;