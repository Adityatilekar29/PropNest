const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const isAdmin = require("../middleware/isAdmin");
const enquiryController = require("../controllers/enquiryController");

// Buyer Routes (Login required)
router.post("/create", auth, enquiryController.createEnquiry);
router.get("/my", auth, enquiryController.getMyEnquiries);

// Admin Routes (Admin login required)
router.get("/all", auth, isAdmin, enquiryController.getAllEnquiries);
router.put("/status/:id", auth, isAdmin, enquiryController.updateEnquiryStatus);
router.delete("/delete/:id", auth, isAdmin, enquiryController.deleteEnquiry);

module.exports = router;