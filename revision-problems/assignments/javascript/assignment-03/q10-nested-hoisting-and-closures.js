// Nested Hoisting and Closures
// BridgeLabz ASSIGNMENT-03 — Question 10
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

function outer(){const message="outer scope";function inner(){const message="inner scope";return message;}return {outerMessage:message,innerMessage:inner()};}
console.log(outer());
// Each function call creates its own lexical environment; closures retain access to their defining scope.
