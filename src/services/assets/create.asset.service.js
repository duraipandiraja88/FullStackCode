//Importing the Prisma Client and other dependencies
const { PrismaClient } = require('@prisma/client');
const Commons = require('../../utils/commons');
const assetMock = require('../../mock/asset.mock.json');

const prisma = new PrismaClient();
const commons = new Commons();

module.exports = class CreateAssetService {
    async CreateAsset(isMockEnabled, input) {
        try {

            if (isMockEnabled) {
                const createAssetData = assetMock.CreateAssetData;
                return commons.generateOutput(createAssetData.data, createAssetData.status, createAssetData.message);
            }
            else{
                const assetData = input && typeof input === 'object' && !Array.isArray(input)
                    ? input.data ?? input
                    : null;

                if (!assetData || typeof assetData !== 'object' || Array.isArray(assetData)) {
                    throw commons.generateOutput(null, 400, 'Request body must contain asset data');
                }

                const { AssetCode, SerialNumber, AssetName, Category, Status, CreatedBy } = assetData;
                if(!AssetCode || !SerialNumber || !AssetName || !Category || !Status || !CreatedBy) {
                    throw commons.generateOutput(null, 400, 'Missing required fields: AssetCode, SerialNumber, AssetName, Category, Status, CreatedBy');
                }

                if(assetData.UserID) {
                    const user = await prisma.user.findUnique({ where: { UserID: assetData.UserID } });
                    if (!user) {
                        throw commons.generateOutput(null, 404, `User with ID ${assetData.UserID} not found`);
                    }
                }

                const existingAssset = await prisma.asset.findMany({
                    where: {
                        AssetCode: assetData.AssetCode,
                        SerialNumber: assetData.SerialNumber
                    }
                });

                if (existingAssset.length > 0) {
                    throw commons.generateOutput(null, 409, 'Asset with the same AssetCode and SerialNumber already exists');
                }

                const createAsset = await prisma.asset.create({ data: assetData });
                
            return commons.generateOutput(createAsset, 201, 'Asset created successfully');
            }
        } catch (error) {
            throw commons.generateOutput(error.data || null, error.status || 500, error.message);
        }
    }
};