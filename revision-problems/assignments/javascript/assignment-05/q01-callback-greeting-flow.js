// Callback Greeting Flow
// BridgeLabz ASSIGNMENT-05 — Question 1
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

function showEndMessage(){console.log("Welcome to the course!");}function greetUser(name,callback){console.log(`Hello ${name}`);callback();}greetUser("Mukul",showEndMessage);
