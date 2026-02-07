const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const Cart = require("../models/Cart");

// ADD TO CART (can add multiple times)
router.post("/add", async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.quantity < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    let cartItem = await Cart.findOne({ productId });

    if (cartItem) {
      cartItem.quantity += quantity;
      cartItem.total =
        cartItem.quantity * (cartItem.price + cartItem.tax);
      await cartItem.save();
    } else {
      cartItem = new Cart({
        productId,
        name: product.name,
        price: product.price,
        tax: product.tax,
        quantity,
        total: quantity * (product.price + product.tax)
      });
      await cartItem.save();
    }

    res.json({ message: "Added to cart", cartItem });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// VIEW CART
router.get("/", async (req, res) => {
  const items = await Cart.find();
  res.json(items);
});

module.exports = router;
