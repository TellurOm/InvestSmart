const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoute = require("./routes/auth");
const walletRoute = require("./routes/wallet");
const investmentRoute = require("./routes/investment");
const investmentsRoute = require("./routes/investments");
const transactionsRoute = require("./routes/transactions");

const app = express();

// ✅ CORS MUST COME FIRST
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5000"],
  credentials: true,
  exposedHeaders: ["Authorization"]
}));

app.use(express.json());

// MongoDB
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("InvestSmart Backend Running");
});

// Routes
app.use("/api/auth", authRoute);
app.use("/api/wallet", walletRoute);
app.use("/api/invest", investmentRoute);
app.use("/api/investments", investmentsRoute);
app.use("/api/transactions", transactionsRoute);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

