const CreateAssetService = require('../services/assets/create.asset.service');
const commons = require('../utils/commons');
const createAssetService = new CreateAssetService();

const ReadAssetService = require('../services/assets/read.asset.service');
const readAssetService = new ReadAssetService();

const UpdateAssetService = require('../services/assets/update.asset.service');
const updateAssetService = new UpdateAssetService();

const DeleteAssetService = require('../services/assets/delete.asset.service');
const deleteAssetService = new DeleteAssetService();

const MetricAssetService = require('../services/assets/metric.asset.service');
const metricAssetService = new MetricAssetService();

// Function for create an asset
const createAsset = async (req, res) => {
    try {
        const isMockEnabled = false; // Set this to true if you want to enable mock data
        const input = req.body;

        const response = await createAssetService.CreateAsset(isMockEnabled, input);
        res.status(response.status).json(response);
    } catch (error) {
        return res.status(error.status || 500).json(error);
    }
};

// Function for read an asset
const readasset = async (req, res) => {
    try {
        const isMockEnabled = false; // Set this to true if you want to enable mock data
        const input = req.body;

        const response = await readAssetService.ReadAsset(isMockEnabled, input);
        res.status(response.status).json(response);
    } catch (error) {
        return res.status(error.status || 500).json(error);
    }
};

// Function for update an asset
const updateAsset = async (req, res) => {
    try {
        const isMockEnabled = false; // Set this to true if you want to enable mock data
        const input = req.body;

        const response = await updateAssetService.UpdateAsset(isMockEnabled, input);
        res.status(response.status).json(response);
    } catch (error) {
        return res.status(error.status || 500).json(error);
    }
};

// Function for delete an asset
const deleteAsset = async (req, res) => {
    try {
        const isMockEnabled = false; // Set this to true if you want to enable mock data
        const input = req.body;

        const response = await deleteAssetService.DeleteAsset(isMockEnabled, input);
        res.status(response.status).json(response);
    } catch (error) {
        return res.status(error.status || 500).json(error);
    }
};

// Function for metric an asset
const metricAsset = async (req, res) => {
    try {
        const isMockEnabled = false; // Set this to true if you want to enable mock data
        const input = req.body;

        const response = await metricAssetService.MetricAsset(isMockEnabled, input);
        res.status(response.status).json(response);
    } catch (error) {
        return res.status(error.status || 500).json(error);
    }
};

module.exports = {
    createAsset,
    readasset,
    updateAsset,
    deleteAsset,
    metricAsset
};