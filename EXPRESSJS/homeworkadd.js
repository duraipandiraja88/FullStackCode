
const express = require('express');
const app = express();

app.use(express.json());

app.post('/calc', (req, res) => {
    const n1 = Number(req.body.n1);
    const n2 = Number(req.body.n2);
    const operator = req.body.operator;

    let result;

    if (operator === '+') {
        result = n1 + n2;
    }

    res.send(`Calc result: ${result}`);
});

app.listen(3002, () => {
    console.log('Server running on port 3002');
});
