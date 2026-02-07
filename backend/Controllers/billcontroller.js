exports.calculateBill = (items) => {
  let subtotal = 0;
  let taxAmount = 0;

  items.forEach(item => {
    subtotal += item.price * item.quantity;
    taxAmount += (item.price * item.quantity * item.tax) / 100;
  });

  return {
    subtotal,
    taxAmount,
    total: subtotal + taxAmount
  };
};
