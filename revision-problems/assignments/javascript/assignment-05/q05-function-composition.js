"use strict";
// Supplemental practice: function composition. The required Person -> Student inheritance
// solution is in q05-person-student-inheritance.js.
const addTax=rate=>price=>price*(1+rate);
const addGST=addTax(.18);
console.log("Price with GST:",addGST(1000).toFixed(2));
