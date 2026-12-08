const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const savedController = require("../controllers/savedPropertyController");

// Buyer Wishlist Routes (Login required)

router.get("/", auth, savedController.getMySavedProperties);
router.post("/:propertyId", auth, savedController.toggleSavedProperty);

module.exports = router;