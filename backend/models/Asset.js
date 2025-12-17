const mongoose = require("mongoose");

const AssetSchema = new mongoose.Schema(
  {
    name: String,
    type: String, // ETF, Crypto, Stock
    price: Number, // simulated price
  },
  { timestamps: true }
);

module.exports = mongoose.model("Asset", AssetSchema);