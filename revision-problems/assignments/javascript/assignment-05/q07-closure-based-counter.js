"use strict";
function makeMultiplier(multiplier){return number=>number*multiplier;}const triple=makeMultiplier(3),double=makeMultiplier(2);console.log(triple(5));console.log(double(9));
// Each returned function closes over its own multiplier value.
