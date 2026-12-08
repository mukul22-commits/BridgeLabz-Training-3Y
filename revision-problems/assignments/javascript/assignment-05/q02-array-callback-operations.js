// Array Callback Operations
// BridgeLabz ASSIGNMENT-05 — Question 2
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

function applyOperation(numbers,operation){return numbers.map(operation);}const values=[1,2,3,4];console.log("Double:",applyOperation(values,n=>n*2));console.log("Square:",applyOperation(values,n=>n*n));
