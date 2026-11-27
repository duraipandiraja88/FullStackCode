// Importing the Prisma Client and other dependencies
const { PrismaClient } = require('@prisma/client');
const Commons = require('../../utils/commons');
const assetMock = require('../../mock/asset.mock.json');

const prisma = new PrismaClient();
const commons = new Commons();

module.exports = class UpdateAssetService {
    async UpdateAsset(isMockEnabled, input) {
        try {
            if (isMockEnabled) {
                const updateAssetData = assetMock.UpdateAssetData;
                return commons.generateOutput(
                    updateAssetData.data,
                    updateAssetData.status,
                    updateAssetData.message
                );
            }



            else {
                const assetData = input?.data ?? input;
                const assetId = Number(assetData?.AssetID);

                if (!assetId) {
                    throw commons.generateOutput(null, 400, 'AssetID is required');
                }

                const existingAsset = await prisma.asset.findUnique({
                    where: { AssetID: assetId }
                });

                if (!existingAsset) {
                    throw commons.generateOutput(null, 404, `Asset with ID ${assetId} not found`);
                }

                const updatedAsset = await prisma.asset.update({
                    where: { AssetID: assetId },
                    data: {
                        AssetName: assetData.AssetName ?? existingAsset.AssetName,
                        AssetCode: assetData.AssetCode ?? existingAsset.AssetCode,
                        SerialNumber: assetData.SerialNumber ?? existingAsset.SerialNumber,
                        Status: assetData.Status ?? existingAsset.Status,
                        Category: assetData.Category ?? existingAsset.Category,
                        ModifiedBy: assetData.ModifiedBy || existingAsset.ModifiedBy || null,
                        ModifiedDate: new Date()
                    }
                });

                return commons.generateOutput(updatedAsset, 200, 'Asset updated successfully');
            }
        } catch (error) {
            throw commons.generateOutput(null, 500, error.message);
        }
    }
};