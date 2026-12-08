// Function Composition
// BridgeLabz ASSIGNMENT-05 — Question 5
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const addTax=rate=>price=>price*(1+rate);const addGST=addTax(.18);console.log("Price with GST:",addGST(1000).toFixed(2));
