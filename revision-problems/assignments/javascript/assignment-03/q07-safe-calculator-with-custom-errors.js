// Safe Calculator With Custom Errors
// BridgeLabz ASSIGNMENT-03 — Question 7
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

class InvalidOperationError extends Error{}
function calculate(a,b,operation){switch(operation){case "add":return a+b;case "subtract":return a-b;case "multiply":return a*b;case "divide":if(b===0)throw new RangeError("Cannot divide by zero");return a/b;case "sqrt":if(a<0)throw new RangeError("Square root requires a non-negative value");return Math.sqrt(a);default:throw new InvalidOperationError("Unknown operation");}}
for(const op of ["add","divide","sqrt","power"]){try{console.log(op,calculate(16,0,op));}catch(error){console.error(error.name,error.message);}}
