// Theme Switcher
// BridgeLabz ASSIGNMENT-07 — Question 4
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

document.querySelectorAll("[data-theme]").forEach(button=>button.addEventListener("click",()=>document.documentElement.dataset.theme=button.dataset.theme));
