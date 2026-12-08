"use strict";
const rawProductName = " wireless headphones PRO ";
const words = rawProductName.trim().toLowerCase().split(/\s+/);
const titleCase = words.map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
const cleanedTitle = titleCase.replace(/Pro\b/i, "Pro Edition");
console.log({ cleanedTitle, length: cleanedTitle.length });