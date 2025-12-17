const express = require("express");
const router = express.Router();

const Transaction = require("../models/Transaction");

// GET USER TRANSACTIONS
router.get("/:userId", async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.params.userId }).sort({ date: -1 });
    res.status(200).json(transactions);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
