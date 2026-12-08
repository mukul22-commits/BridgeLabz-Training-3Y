"use strict";
const x = 16.75;
const randomNumber = Math.floor(Math.random() * 41) + 10;
console.log(`Rounded: ${Math.round(x)} | Square root: ${Math.sqrt(x).toFixed(3)} | Cube: ${Math.pow(x,3).toFixed(3)} | Random 10–50: ${randomNumber}`);