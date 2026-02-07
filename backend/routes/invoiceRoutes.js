const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

router.get("/generate", async (req, res) => {
  const items = await Cart.find();

  let subtotal = 0;
  let tax = 0;

  items.forEach(i => {
    subtotal += i.price * i.quantity;
    tax += i.tax * i.quantity;
  });

  res.json({
    date: new Date(),
    items,
    subtotal,
    tax,
    grandTotal: subtotal + tax
  });
});

module.exports = router;
