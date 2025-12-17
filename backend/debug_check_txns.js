const mongoose = require("mongoose");
const Transaction = require("./models/Transaction");
require("dotenv").config();

async function check() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connected to DB");

        const count = await Transaction.countDocuments();
        console.log(`Total Transactions: ${count}`);

        const txns = await Transaction.find().sort({ date: -1 }).limit(5);
        console.log("Latest 5 Transactions:");
        console.log(JSON.stringify(txns, null, 2));

        process.exit();
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

check();
