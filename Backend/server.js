const express = require("express");
const cors = require("cors");
const connectDB = require("./src/db/db");
require("dotenv").config();
const app = express();
const path = require("node:path");

app.use(cors());
app.use(express.json());

require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);

connectDB();

app.get("/", (req, res) => {
    res.send("propnest-portal Backend is running");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});