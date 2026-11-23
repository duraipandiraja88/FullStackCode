const express=require('express');
const app=express();
app.use(express.json());
const persons = [
    { id: 1, name: "Raja", age: 30, city: "Chennai" },
    { id: 2, name: "Kumar", age: 25, city: "Madurai" },
    { id: 3, name: "Priya", age: 28, city: "Coimbatore" },
    { id: 4, name: "Arun", age: 32, city: "Tirunelveli" },
    { id: 5, name: "Divya", age: 26, city: "Trichy" }
];
app.get('/users', (req, res) => {
    res.json({
        message: 'Users fetched successfully',
        persons,
        status: 200,
        endpoint: req.endpoint,
        method: req.method
    });
});

app.listen(3002, () => {
    console.log('Server running on port 3002');
});
