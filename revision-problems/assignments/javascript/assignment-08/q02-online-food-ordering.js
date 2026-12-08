// Online Food Ordering
// BridgeLabz ASSIGNMENT-08 — Question 2
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const menu={pizza:220,pasta:180,salad:120};function calculateBill(orderItems){const prices=orderItems.map(name=>{if(!(name in menu))throw new Error(`Unknown menu item: ${name}`);return menu[name];});return prices.reduce((total,price)=>total+price,0);}try{console.log("Bill:",calculateBill(["pizza","salad"]));}catch(error){console.error(error.message);}
