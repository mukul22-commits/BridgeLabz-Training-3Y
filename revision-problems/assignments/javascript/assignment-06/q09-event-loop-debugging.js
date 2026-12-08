// Event Loop Debugging
// BridgeLabz ASSIGNMENT-06 — Question 9
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

console.log("1: script");setTimeout(()=>console.log("4: timer"),0);Promise.resolve().then(()=>console.log("3: microtask"));console.log("2: synchronous");
