"use strict";
// Supplemental composition example; required inheritance solution is q05-person-student-inheritance.js.
const addTax=rate=>price=>price*(1+rate);console.log("Price with GST:",addTax(.18)(1000).toFixed(2));
