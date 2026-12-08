// Dynamic Object Updater
// BridgeLabz ASSIGNMENT-04 — Question 8
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const user={name:"John",email:"john@mail.com",age:21};function updateUser(current,changes){const next={...current,...changes};if(next.age<0||next.age>120)throw new RangeError("Age must be between 0 and 120");return next;}console.log(updateUser(user,{name:"Mukul",age:22}));
