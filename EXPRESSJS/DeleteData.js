const express = require('express');
const app = express();
app.use(express.json());

const persons = [{ id: 1, name: "Raja", age: 30, city: "Chennai" },
    { id: 2, name: "Kumar", age: 25, city: "Madurai" },
    { id: 3, name: "Priya", age: 28, city: "Coimbatore" },
    { id: 4, name: "Arun", age: 32, city: "Tirunelveli" },
    { id: 5, name: "Divya", age: 26, city: "Trichy" }
];

app.delete("/persons/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = persons.findIndex(person => person.id === id);        

    if (index === -1) {
        return res.status(404).json({ message: "Record not found" });
    }   

    persons.splice(index, 1);
    return res.status(200).json({ message: "Record deleted successfully" });
});

app.listen(3009, () => {
    console.log("Server running at 3009");
});