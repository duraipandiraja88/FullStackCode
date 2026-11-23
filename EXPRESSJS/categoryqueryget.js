const express = require('express');
const app = express();

// Sample product data
let products = [
    { id: 1, name: "Laptop", category: "electronics", price: 1000 },
    { id: 2, name: "Phone", category: "electronics", price: 500 },
    { id: 3, name: "Shoes", category: "fashion", price: 300 },
    { id: 4, name: "Watch", category: "fashion", price: 250 }
];

// GET all products by category using query parameter
app.get('/productsdata', (req, res) => {
    const category = req.query.category; // Get category from query parameter

    if (!category) {
        return res.status(400).json({
            error: "Category query parameter is required"
        });
    }

    const filteredProducts = products.filter(
        p => p.category === category
    );

    if (filteredProducts.length === 0) {
        return res.status(404).json({
            error: "No products found in this category"
        });
    }

    return res.status(200).json(filteredProducts);
});
app.listen(3007, () => {
    console.log('Server running on port 3007');
});