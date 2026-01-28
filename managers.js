const express = require("express");
const router = express.Router();

let managers = [
  { id: 1, name: "Ccpho", department: "IT" }
];

// GET all the managers//
router.get("/", (req, res) => {
  res.json(managers);
});

// POST managers//
router.post("/", (req, res) => {
  const newManager = {
    id: managers.length + 1,
    name: req.body.name,
    department: req.body.department
  };

  managers.push(newManager);
  res.status(201).json(newManager);
});

module.exports = router;
