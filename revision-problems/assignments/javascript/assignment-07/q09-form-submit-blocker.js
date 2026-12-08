// Form Submit Blocker
// BridgeLabz ASSIGNMENT-07 — Question 9
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

document.querySelector("form").addEventListener("submit",event=>{const required=[...event.currentTarget.querySelectorAll("[required]")];if(required.some(field=>!field.value.trim())){event.preventDefault();document.querySelector("#status").textContent="Complete all required fields.";}});
