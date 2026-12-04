const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const isAdmin = require("../middleware/isAdmin");
const userController = require("../controllers/userController");

// Admin User Management Routes
router.get("/all", auth, isAdmin, userController.getAllUsers);
router.put("/status/:id", auth, isAdmin, userController.updateUserStatus);
router.delete("/delete/:id", auth, isAdmin, userController.deleteUser);

module.exports = router;