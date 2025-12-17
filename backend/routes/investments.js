const express = require("express");
const router = express.Router();
const Investment = require("../models/Investment");
const Asset = require("../models/Asset");

// GET all investments for a user
router.get("/", async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json("Missing userId");
    const investments = await Investment.find({ userId });
    // Populate asset details
    const assets = await Asset.find();
    const investmentsWithAsset = investments.map(inv => {
      const asset = assets.find(a => a._id.toString() === inv.assetId);
      return { ...inv._doc, asset };
    });
    res.status(200).json(investmentsWithAsset);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
