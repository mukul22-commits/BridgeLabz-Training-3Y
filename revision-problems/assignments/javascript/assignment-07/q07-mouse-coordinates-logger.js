// Mouse Coordinates Logger
// BridgeLabz ASSIGNMENT-07 — Question 7
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

document.addEventListener("mousemove",event=>{document.querySelector("#coordinates").textContent=`X: ${event.clientX}, Y: ${event.clientY}`;});
