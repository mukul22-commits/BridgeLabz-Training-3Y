// Hoisting Lab - The Sequence Trap
// BridgeLabz ASSIGNMENT-03 — Question 5
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

// Function declarations are hoisted; let/const remain in the temporal dead zone until initialized.
console.log("Function declaration:",describe());
function describe(){return "Function declarations can be called before their definition";}
const arrowDescribe=()=> "Arrow functions are not hoisted like declarations";
console.log(arrowDescribe());
