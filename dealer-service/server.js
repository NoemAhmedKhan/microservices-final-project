const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const DEALERS_BY_PRODUCT = {
  1: [
    { dealer: "Apex Tech", price: 1199 },
    { dealer: "Prime Supply", price: 1149 },
    { dealer: "TechMart", price: 1225 }
  ],
  2: [
    { dealer: "Apex Tech", price: 199 },
    { dealer: "SoundWave Co", price: 185 },
    { dealer: "Prime Supply", price: 205 }
  ],
  3: [
    { dealer: "Prime Supply", price: 499 },
    { dealer: "OfficeHub", price: 475 },
    { dealer: "TechMart", price: 510 }
  ]
};

app.get("/", (req, res) => {
  res.json({ status: "Dealer pricing service running" });
});

app.get("/dealers", (req, res) => {
  const productId = req.query.productId;
  if (productId && DEALERS_BY_PRODUCT[productId]) {
    return res.json(DEALERS_BY_PRODUCT[productId]);
  }
  return res.json(DEALERS_BY_PRODUCT);
});

const port = process.env.PORT || 8080;
app.listen(port, "0.0.0.0", () => {
  console.log(`Dealer service listening on port ${port}`);
});
