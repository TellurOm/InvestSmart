const mongoose = require("mongoose");

const InvestmentSchema = new mongoose.Schema(
  {
    userId: String,
    assetId: String,
    assetName: String,
    amount: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Investment", InvestmentSchema);