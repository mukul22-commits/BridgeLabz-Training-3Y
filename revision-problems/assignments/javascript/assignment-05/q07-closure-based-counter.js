"use strict";
// Q7: makeMultiplier closes over multiplier and returns a reusable function.
function makeMultiplier(multiplier){return function(number){return number*multiplier;};}
const triple=makeMultiplier(3);const double=makeMultiplier(2);
console.log(triple(5)); // 15
console.log(double(9)); // 18
// The returned functions retain access to their own multiplier after makeMultiplier has returned.
