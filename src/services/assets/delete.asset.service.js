// Importing the Prisma Client and other dependencies
const { PrismaClient } = require('@prisma/client');
const Commons = require('../../utils/commons');
const assetMock = require('../../mock/asset.mock.json');

const prisma = new PrismaClient();
const commons = new Commons();

module.exports = class DeleteAssetService {
    async DeleteAsset(isMockEnabled, input) {
        try {
            if (isMockEnabled) {
                const deleteAssetData = assetMock.DeleteAssetData;
                return commons.generateOutput(
                    deleteAssetData.data,
                    deleteAssetData.status,
                    deleteAssetData.message
                );
            } else {
                const assetData = input && typeof input === 'object' && !Array.isArray(input)
                    ? input.data ?? input
                    : null;

                if (!assetData || typeof assetData !== 'object' || Array.isArray(assetData)) {
                    throw commons.generateOutput(null, 400, 'Request body must contain asset data');
                }

                const { AssetID, ModifiedBy } = assetData;
                const assetId = Number(AssetID);

                if (!assetId || Number.isNaN(assetId)) {
                    throw commons.generateOutput(null, 400, 'Missing or invalid required field: AssetID');
                }

                const existingAsset = await prisma.asset.findUnique({
                    where: { AssetID: assetId }
                });

                if (!existingAsset) {
                    throw commons.generateOutput(null, 404, `Asset with ID ${assetId} not found`);
                }

                if (existingAsset.IsDeleted) {
                    throw commons.generateOutput(null, 400, `Asset with ID ${assetId} is already deleted`);
                }

                const deletedAsset = await prisma.asset.update({
                    where: { AssetID: assetId },
                    data: {
                        IsDeleted: true,
                        ModifiedBy: ModifiedBy || existingAsset.ModifiedBy || null,
                        ModifiedDate: new Date()
                    }
                });

                return commons.generateOutput(deletedAsset, 200, 'Asset deleted successfully');
            }
        } catch (error) {
            throw commons.generateOutput(error.data || null, error.status || 500, error.message);
        }
    }
};