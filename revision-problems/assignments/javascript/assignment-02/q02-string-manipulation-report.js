// Assignment 2, Q2: String Manipulation Report
"use strict";
const rawProductName = " wireless headphones PRO ";
const words = rawProductName.trim().toLowerCase().split(/\s+/);
const titleCase = words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
const cleanedTitle = titleCase.replace(/Pro\b/i, "Pro Edition");
console.log("Clean title:", cleanedTitle);
console.log("Length:", cleanedTitle.length);