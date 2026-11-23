    const express = require("express");
const basicAuth = require("express-basic-auth");
const app = express();

app.use(
    basicAuth({
        users: { "admin": "1234" },
        unauthorizedResponse:
            "Unauthorized access. Please provide valid credentials."
    })
);

app.get("/protected", (req, res) => {
    res.send("You are authenticated");
});

const port = 3020;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});