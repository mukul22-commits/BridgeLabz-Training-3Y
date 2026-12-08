// Assignment 2, Q6: Event-Based Counter Simulation
"use strict";
let count = 0;
function createCounter() {
  let localUpdates = 0;
  function logCount(action) {
    localUpdates += 1;
    console.log(`${action}: count=${count}, updates=${localUpdates}`);
  }
  return {
    increment() { count += 1; logCount("Increment"); },
    decrement() { count -= 1; logCount("Decrement"); }
  };
}
const counter = createCounter();
counter.increment();
counter.increment();
counter.decrement();