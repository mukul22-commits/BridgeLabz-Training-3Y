// Custom Prototype Method
// BridgeLabz ASSIGNMENT-05 — Question 8
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

Array.prototype.lastItem=function(){return this[this.length-1];};console.log([10,20,30].lastItem());
// In production, prefer a standalone helper over modifying built-in prototypes.
