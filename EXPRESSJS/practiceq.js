
const express = require("express");
const app = express();

const employees = [
  { id: 1, firstName: "mari", lastName: "appan", department: "IT" },
  { id: 2, firstName: "  priya ", lastName: "Kumar", department: "HR" },
  { id: 3, firstName: "ARUN", lastName: "raj", department: "IT" }
];

app.get("/employees/formatted", (req, res) => {

  let result = [];

  for (let employee of employees) {

    let first = employee.firstName.trim().toLowerCase();
    let last = employee.lastName.trim().toLowerCase();

    if (first.length > 0) {
      first = first.slice(0, 1).toUpperCase() + first.slice(1);
    }

    if (last.length > 0) {
      last = last.slice(0, 1).toUpperCase() + last.slice(1);
    }

    let fullName = `${first} ${last}`;


    result.push({
      id: employee.id,
      fullName: fullName,
      department: employee.department
    });
  }

  res.json(result);
});


app.get("/employees/search", (req, res) => {

  let name = req.query.name || "";
  name = name.trim().toLowerCase();

  if (name === "") {
    return res.json([]);
  }

  let result = [];

  for (let employee of employees) {

    let first = employee.firstName.trim().toLowerCase();
    let last = employee.lastName.trim().toLowerCase();

    let fullName = `${first} ${last}`;

    if (
      first.indexOf(name) !== -1 ||
      last.indexOf(name) !== -1 ||
      fullName.indexOf(name) !== -1
    ) {
      result.push(employee);
    }
  }

  res.json(result);
});




app.listen(3013, () => {
  console.log("Server running on port 3013");
});

