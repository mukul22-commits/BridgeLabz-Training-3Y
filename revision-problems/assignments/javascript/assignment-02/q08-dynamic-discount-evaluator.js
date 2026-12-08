// Assignment 2, Q8: Dynamic Discount Evaluator
"use strict";
const cart = [
  { item: "Laptop", category: "electronics", price: 45000 },
  { item: "Shoes", category: "fashion", price: 2500 },
  { item: "Book", category: "education", price: 600 }
];
const discountedItems = cart.map(product => {
  const rate = product.category === "electronics" ? 0.10 : product.category === "fashion" ? 0.05 : 0;
  return { ...product, discount: rate, finalPrice: product.price * (1 - rate) };
});
const subtotalAfterItemDiscounts = discountedItems.reduce((sum, product) => sum + product.finalPrice, 0);
const extraDiscount = subtotalAfterItemDiscounts > 50000 ? 0.05 : 0;
const finalTotal = subtotalAfterItemDiscounts * (1 - extraDiscount);
console.table(discountedItems);
console.log({ subtotalAfterItemDiscounts, extraDiscount: extraDiscount * 100 + "%", finalTotal: finalTotal.toFixed(2) });