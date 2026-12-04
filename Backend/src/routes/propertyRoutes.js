const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const isAdmin = require("../middleware/isAdmin");
const propertyController = require("../controllers/propertyController");
const upload = require("../middleware/multer");

// Public Routes (Konihi baghu shakto)
router.get("/get/property", propertyController.getAllProperty);
router.get("/get/property/:id", propertyController.getSingleProperty);

// Admin Only Routes
router.post("/create/property", auth, isAdmin, upload.array("images", 5), propertyController.createProperty);
router.put("/edit/property/:id", auth, isAdmin, upload.array("images", 5), propertyController.updateProperty);
router.put("/update/property/:statusId", auth, isAdmin, propertyController.updatePropertyStatus);
router.delete("/delete/property/:id", auth, isAdmin, propertyController.deleteProperty);

module.exports = router;