const router = require("express").Router();
const User = require("../models/User");
const Asset = require("../models/Asset");
const Investment = require("../models/Investment");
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

// ADD MOCK ASSETS (run once)
router.post("/add-assets", async (req, res) => {
  try {
    await Asset.insertMany([
      { name: "Tech ETF", type: "ETF", price: 100 },
      { name: "Bitcoin", type: "Crypto", price: 200 },
      { name: "Green Energy Fund", type: "Stock", price: 150 },
    ]);
    res.status(200).json("Assets added");
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET ALL ASSETS
router.get("/assets", async (req, res) => {
  try {
    const assets = await Asset.find();
    res.status(200).json(assets);
  } catch (err) {
    res.status(500).json(err);
  }
});

const Transaction = require("../models/Transaction"); // Add Import

// INVEST
router.post("/invest", verifyToken, async (req, res) => {
  try {
    const { userId, assetId, amount } = req.body;
    if (req.userId !== userId) return res.status(403).json("Unauthorized");

    const user = await User.findById(userId);
    if (!user) return res.status(404).json("User not found");

    if (user.walletBalance < amount)
      return res.status(400).json("Insufficient wallet balance");

    const asset = await Asset.findById(assetId);

    user.walletBalance -= amount;
    await user.save();

    const investment = new Investment({
      userId,
      assetId,
      assetName: asset.name,
      amount,
    });

    await investment.save();

    // Create Transaction Record
    await Transaction.create({
      userId,
      type: "investment",
      amount: Number(amount),
      description: `Invested in ${asset.name}`
    });

    res.status(200).json("Investment successful");
  } catch (err) {
    res.status(500).json(err);
  }
});

// USER INVESTMENTS
router.get("/:userId", async (req, res) => {
  try {
    const investments = await Investment.find({
      userId: req.params.userId,
    });
    res.status(200).json(investments);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;