// Assignment 1, Q6: Progressive Discount System
"use strict";
const purchaseTotal = 7200;
let discountRate = 0;
if (purchaseTotal >= 10000) discountRate = 0.25;
else if (purchaseTotal >= 5000) discountRate = 0.15;
else if (purchaseTotal >= 2000) discountRate = 0.05;
const discountAmount = purchaseTotal * discountRate;
const finalPrice = Math.round(purchaseTotal - discountAmount);
console.log({ originalTotal: purchaseTotal, discount: discountRate * 100 + "%", finalPrice });