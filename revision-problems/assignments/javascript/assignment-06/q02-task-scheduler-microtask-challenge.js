// Task Scheduler Microtask Challenge
// BridgeLabz ASSIGNMENT-06 — Question 2
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

console.log("Synchronous start");setTimeout(()=>console.log("Timer task"),0);Promise.resolve().then(()=>console.log("Promise microtask"));console.log("Synchronous end");
