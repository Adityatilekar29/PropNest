const express = require("express");
const cors = require("cors");
const connectDB = require("./src/db/db");
require("dotenv").config();
const app = express();
const path = require("node:path");
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);

connectDB();

app.use(cors());
app.use(express.json());
app.use("/images", express.static(path.join(__dirname, "media")))

app.use("/media", express.static("media"));
const authRoutes = require("./src/routes/authRoutes");
const propertyRoutes = require("./src/routes/propertyRoutes");
const enquiryRoutes = require("./src/routes/enquiryRoutes");
const savedRoutes = require("./src/routes/savedRoutes");
const userRoutes = require("./src/routes/userRoutes");
const contactRoutes = require("./src/routes/contactRoutes");

app.use("/api/contact", contactRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/saved", savedRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
    res.send("propnest-portal Backend is running");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});