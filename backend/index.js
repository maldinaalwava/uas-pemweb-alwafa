const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// API dummy
app.get("/api/transactions", (req, res) => {
  res.json([
    {
      id: 1,
      from: "0xABC123",
      amount: "0.5 ETH"
    },
    {
      id: 2,
      from: "0xDEF456",
      amount: "1 ETH"
    }
  ]);
});

// jalankan server
app.listen(5000, () => {
  console.log("Backend jalan di http://localhost:5000");
});
