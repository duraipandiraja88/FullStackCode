//generate beginner level xpress cde for create product api with get, post, put and delete methods with sample data
const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sample product data  
let products = [
    { id: 1, name: "Laptop", category: "electronics", price: 1000 },
    { id: 2, name: "Phone", category: "electronics", price: 500 },
    { id: 3, name: "Shoes", category: "fashion", price: 300 },
    { id: 4, name: "Watch", category: "fashion", price: 250 }
];
app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');
    res.json(product);
});

app.post('/products', (req, res) => {
    const product = {
        id: products.length + 1,
        name: req.body.name,
        category: req.body.category,
        price: req.body.price
    };
    products.push(product);
    res.status(201).json(product);
});

app.put('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');

    product.name = req.body.name;
    product.category = req.body.category;
    product.price = req.body.price;

    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');

    products = products.filter(p => p.id !== parseInt(req.params.id));
    res.status(200).send('Product deleted');
});

