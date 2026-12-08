// Closure-Based Counter
// BridgeLabz ASSIGNMENT-05 — Question 7
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

function createCounter(start=0){let count=start;return {increment(){return ++count;},decrement(){return --count;},value(){return count;}};}const counter=createCounter();console.log(counter.increment(),counter.increment(),counter.value());
