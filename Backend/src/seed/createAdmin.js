require("dotenv").config();
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const UserModel = require("../models/User");

async function seedAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const existingAdmin = await UserModel.findOne({ email: "admin@propnest.in" });
        if (existingAdmin) {
            console.log("Admin already exists!");
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash("admin123", 10);

        await UserModel.create({
            name: "PropNest Admin",
            email: "admin@propnest.in",
            phone: "9822000000",
            password: hashedPassword,
            role: "admin",
            isVerified: true,
            status: "active"
        });

        console.log("Admin created: admin@propnest.in / admin123");
        process.exit(0);
    } catch (error) {
        console.error("Seed error:", error.message);
        process.exit(1);
    }
}

seedAdmin();