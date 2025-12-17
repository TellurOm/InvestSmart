const router = require("express").Router();
const User = require("../models/User.js");
const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json("No token provided");
  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json("Invalid token format");
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json("Invalid token");
    req.userId = decoded.id;
    next();
  });
}

const Transaction = require("../models/Transaction");

// DEPOSIT MONEY
router.post("/deposit", verifyToken, async (req, res) => {
  try {
    const { userId, amount } = req.body;
    if (req.userId !== userId) return res.status(403).json("Unauthorized");

    const user = await User.findById(userId);
    if (!user) return res.status(404).json("User not found");

    user.walletBalance += Number(amount);
    await user.save();

    // Create Transaction Record
    await Transaction.create({
      userId,
      type: "deposit",
      amount: Number(amount),
      description: "Wallet Deposit"
    });

    res.status(200).json({
      message: "Deposit successful",
      walletBalance: user.walletBalance,
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

// WITHDRAW MONEY
router.post("/withdraw", verifyToken, async (req, res) => {
  try {
    const { userId, amount } = req.body;
    if (req.userId !== userId) return res.status(403).json("Unauthorized");

    const user = await User.findById(userId);
    if (!user) return res.status(404).json("User not found");

    if (user.walletBalance < amount)
      return res.status(400).json("Insufficient balance");

    user.walletBalance -= Number(amount);
    await user.save();

    // Create Transaction Record
    await Transaction.create({
      userId,
      type: "withdraw",
      amount: Number(amount),
      description: "Wallet Withdrawal"
    });

    res.status(200).json({
      message: "Withdrawal successful",
      walletBalance: user.walletBalance,
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET WALLET BALANCE
router.get("/", async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json("Missing userId");
    const user = await User.findById(userId);
    if (!user) return res.status(404).json("User not found");
    res.status(200).json({ balance: user.walletBalance });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;