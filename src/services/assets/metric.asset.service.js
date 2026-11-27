const { PrismaClient } = require('@prisma/client');
const Commons = require('../../utils/commons');
const assetMock = require('../../mock/asset.mock.json');

const prisma = new PrismaClient();
const commons = new Commons();

module.exports = class MetricAssetService {

    async MetricAsset(isMockEnabled, input) {
        try {
            if (isMockEnabled) {
                const metricAssetData = assetMock.MetricAssetData;
                return commons.generateOutput(metricAssetData.data, metricAssetData.status, metricAssetData.message);
            }
            else {
                const totalAssets = await prisma.asset.findMany({
                    where: { IsDeleted: false }
                });

                const assignedAssets = await prisma.asset.findMany({
                    where: {
                        Status: 'Assigned',
                        IsDeleted: false
                    }
                });

                const availableAssets = await prisma.asset.findMany({
                    where: {
                        Status: 'Available',
                        IsDeleted: false
                    }
                });

                const damagedAssets = await prisma.asset.findMany({
                    where: {
                        Status: 'Damaged',
                        IsDeleted: false
                    }
                });

                const assetMetrics = {
                    totalAssets: totalAssets.length,
                    assignedAssets: assignedAssets.length,
                    availableAssets: availableAssets.length,
                    damagedAssets: damagedAssets.length
                };

                return commons.generateOutput(assetMetrics, 200, "Asset Metrics retrieved Successfully");
            }
        }
        catch (error) {
            throw commons.generateOutput(error.data || null, error.status || 500, error.message);
        }
    }
};