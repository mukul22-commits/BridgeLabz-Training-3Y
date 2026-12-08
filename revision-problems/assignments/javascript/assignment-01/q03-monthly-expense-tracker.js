// Assignment 1, Q3: Monthly Expense Tracker
"use strict";
const expenses = { food: 4500, travel: 1800, rent: 9000, bills: 2200, leisure: 1500 };
let total = 0;
for (const amount of Object.values(expenses)) total += amount;
const average = total / Object.keys(expenses).length;
const taxRate = 0.10;
const finalAmount = total + total * taxRate;
console.log("Expenses:", expenses);
console.log(`Total: ₹${total.toFixed(2)}`);
console.log(`Average: ₹${average.toFixed(2)}`);
console.log(`Final after 10% tax: ₹${finalAmount.toFixed(2)}`);