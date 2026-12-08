const express = require("express");
const {
  calculate,
  getHistory,
  deleteHistoryItem
} = require("../controllers/emiController");

const router = express.Router();

router.post("/calculate", calculate);
router.get("/history", getHistory);
router.delete("/history/:id", deleteHistoryItem);

module.exports = router;
