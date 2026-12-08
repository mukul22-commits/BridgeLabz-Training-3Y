// Assignment 2, Q3: Math Utility Dashboard
"use strict";
const x = 16.75;
const randomNumber = Math.floor(Math.random() * 41) + 10;
console.log(`Input: ${x}
Rounded: ${Math.round(x)}
Square root: ${Math.sqrt(x).toFixed(3)}
Cube: ${Math.pow(x, 3).toFixed(3)}
Random integer (10–50): ${randomNumber}`);