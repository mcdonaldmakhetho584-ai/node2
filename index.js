const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Import routes//
const employeeRoutes = require("./routes/employees");
const managerRoutes = require("./routes/managers");

// Routes//
app.use("/employees", employeeRoutes);
app.use("/managers", managerRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
