// Employee Bonus Calculator
// BridgeLabz ASSIGNMENT-03 — Question 2
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

"use strict";
const employees=[{name:"Asha",salary:"60000",years:"4"},{name:"Ravi",salary:"45000",years:"2"}];
for(const employee of employees){try{const salary=Number(employee.salary),years=Number(employee.years);if(!Number.isFinite(salary)||!Number.isFinite(years))throw new TypeError("Invalid salary or experience");const bonus=salary*(years>3?.10:.05);console.log(`${employee.name}: bonus ₹${bonus.toFixed(2)}`);}catch(error){console.error(employee.name,error.message);}}
