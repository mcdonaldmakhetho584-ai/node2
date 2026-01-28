const express = require("express");
const router = express.Router();

let employees = [
  { id: 1, name: "Will", role: "Developer" },
  { id: 2, name: "Mc", role: "Designer" }
];

// GET all employees//
router.get("/", (req, res) => {
  res.json(employees);
});

// POST employee//
router.post("/", (req, res) => {
  const newEmployee = {
    id: employees.length + 1,
    name: req.body.name,
    role: req.body.role
  };
  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

// PATCH employee//
router.patch("/:id", (req, res) => {
  const employee = employees.find(
    e => e.id === parseInt(req.params.id)
  );

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  employee.name = req.body.name || employee.name;
  employee.role = req.body.role || employee.role;

  res.json(employee);
});

// DELETE employee//
router.delete("/:id", (req, res) => {
  const index = employees.findIndex(
    e => e.id === parseInt(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({ message: "Employee not found" });
  }

  employees.splice(index, 1);
  res.json({ message: "Employee deleted" });
});

module.exports = router;
