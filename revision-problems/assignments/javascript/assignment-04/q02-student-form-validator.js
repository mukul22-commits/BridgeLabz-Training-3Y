// Student Form Validator
// BridgeLabz ASSIGNMENT-04 — Question 2
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function validateStudent(student){const errors=[];if(!student.name.trim())errors.push("Name is required");if(!emailPattern.test(student.email))errors.push("Email is invalid");return errors;}
console.log(validateStudent({name:"Asha",email:"asha@example.com"}));
