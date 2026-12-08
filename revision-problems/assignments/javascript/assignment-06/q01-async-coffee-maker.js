// Async Coffee Maker
// BridgeLabz ASSIGNMENT-06 — Question 1
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));async function makeCoffee(){try{console.log("Boiling water...");await wait(1000);console.log("Brewing coffee...");await wait(1000);console.log("Pouring coffee...");await wait(1000);console.log("Coffee ready for the team!");}catch(error){console.error("Coffee failed:",error.message);}}makeCoffee();
