const express = require("express");
//used to create middleware,Api
const cors = require("cors");
//Needed because rontend runs on different port block Api calls
const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();
app.use(cors());
//Allows frontend to call backend Api
app.use(express.json());
//Allow backend to read json from projects
app.get("/", (req, res) => {
    res.send("Colab Path is running");
});
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api", applicationRoutes);

module.exports = app;
//Makes app useable in other routes