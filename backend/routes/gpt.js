const express = require("express");
const router = express.Router();
const { analyzeData } = require("../controllers/gptController");

router.post("/analyze", analyzeData);

module.exports = router;
