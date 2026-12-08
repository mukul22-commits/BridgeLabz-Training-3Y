// Login Form Validation
// BridgeLabz ASSIGNMENT-04 — Question 7
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const credentials={username:"mukul_dev",password:"SecurePass8"};const valid= /^[a-zA-Z0-9_]{4,20}$/.test(credentials.username)&&credentials.password.length>=8;console.log(valid?"Credentials accepted":"Invalid username or password");
