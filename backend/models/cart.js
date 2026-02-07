const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product"
  },
  name: String,
  price: Number,
  tax: Number,
  quantity: Number,
  total: Number
});

module.exports = mongoose.model("Cart", cartSchema);
