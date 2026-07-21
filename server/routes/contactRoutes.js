const express = require("express");
const router = express.Router();
const { submitContact } = require("../controllers/contactController");

// Maps to POST /api/contacts
router.post("/", submitContact);

module.exports = router;
