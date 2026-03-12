const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config({ path: "./backend/.env" });

const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/employees", employeeRoutes);

app.get("/", (req, res) => {
    res.send("Employee Management API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
