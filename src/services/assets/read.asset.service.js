//Importing the Prisma Client and other dependencies
const { PrismaClient } = require('@prisma/client');
const Commons = require('../../utils/commons');
const assetMock = require('../../mock/asset.mock.json');

const prisma = new PrismaClient();
    
const commons = new Commons();

module.exports = class ReadAssetService {
    async ReadAsset(isMockEnabled, input) {
        try {

            if (isMockEnabled) {
                const readAssetData = assetMock.ReadAssetData;
                return commons.generateOutput(readAssetData.data, readAssetData.status, readAssetData.message);
            }
            else {

                let output = []; // <-- 1. null -> []
                const { filter, fields, page, limit, sort } = input;
              // Check if any required input parameters are missing
        if (filter === undefined || fields === undefined || page === undefined || limit === undefined || sort === undefined) {

            // If missing, throw an error indicating which parameters are required
            throw commons.generateOutput(null, 422, "Missing required fields: filter, fields, page, limit, or sort"); // <-- 2. common -> commons
        }

        // Define the fields to be selected for each asset record
        const selectedFields = {
            AssetID: true,
            AssetName: true,
            AssetCode: true,
            SerialNumber: true,
            Status: true,
            PurchaseDate: true,
            CreatedBy: true,
            IsDeleted: true,
            UserID: true,
            Category: true,
            User: {
                select: {
                    UserName: true
                }
            }
            }

            // Build the query for Prisma with the given filters, fields, pagination, and sorting
const prismaQuery = {
    where: {
        ...filter, // Add any additional filters passed in the input

        AssetCode: filter.AssetCode ? {
            contains: filter.AssetCode,
            mode: "insensitive"
        } : undefined, // Filter by AssetCode if provided
    },

    select: Object.keys(selectedFields).length > 0 ? selectedFields : undefined, // Select the defined fields

    take: limit, // Limit the results based on pagination

    skip: page * limit, // Skip records based on the page number

    orderBy: Object.keys(sort).length
    ? Object.entries(sort).map(([key, value]) => ({ [key]: value })) // Sort the results based on the provided sort object
    : undefined, // If no sort is provided, do not apply any sorting
};
// Execute the query using Prisma to fetch the asset records
const assets = await prisma.asset.findMany(prismaQuery);

if (assets.length === 0) {
    // If no assets are found, throw an error indicating that no records were found
    throw commons.generateOutput(null, 404, "No asset records found");
}
//Loop through the assets and format the response data
for(let assetData of assets){
    const formatData = {
        AssetID:assetData?.AssetID,
        AssetName:assetData?.AssetName,
        AssetCode:assetData?.AssetCode,
        SerialNumber:assetData?.SerialNumber,
        Status:assetData?.Status,
        PurchaseDate:assetData?.PurchaseDate,
        CreatedBy:assetData?.CreatedBy,
        IsDeleted:assetData?.IsDeleted,
        UserID:assetData?.UserID,
        Category:assetData?.Category,
        UserName:assetData?.User?.UserName

        }
        output.push(formatData)
    } // <-- 3. loop close aagum idam

    return commons.generateOutput(output, 200, "Assets retrieved successfully") // <-- 3. loop veliya move panniyachu
            }
        } catch (error) {
            throw commons.generateOutput(error.data || null, error.status || 500, error.message);
        }
    }
};