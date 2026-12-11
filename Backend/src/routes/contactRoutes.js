const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const isAdmin = require("../middleware/isAdmin");
const {
  createContact,
  getContact,
  updateContactStatus,
  deleteContact,
} = require("../controllers/contactController");

router.post("/create", createContact);
router.get("/all", auth, isAdmin, getContact);
router.put("/status/:id", auth, isAdmin, updateContactStatus);
router.delete("/delete/:id", auth, isAdmin, deleteContact);

module.exports = router;