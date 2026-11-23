
const express = require('express');
const app = express();

const products = [
    { id: 1, name: "Laptop", category: "electronics", price: 1000 },
    { id: 2, name: "Phone", category: "electronics", price: 500 },
    { id: 3, name: "Shoes", category: "fashion", price: 300 }
];

app.get('/products/:category', (req, res) => {
    const category = req.params.category;

    const filteredProducts = products.filter(
        product => product.category === category
    );

    res.json(filteredProducts);
});

app.listen(3001, () => {
    console.log('Server running on port 3001');
});
