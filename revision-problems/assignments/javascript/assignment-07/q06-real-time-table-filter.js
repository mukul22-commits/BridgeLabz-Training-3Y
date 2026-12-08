// Real-Time Table Filter
// BridgeLabz ASSIGNMENT-07 — Question 6
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const query=document.querySelector("#filter");query.addEventListener("input",()=>{const term=query.value.toLowerCase();document.querySelectorAll("tbody tr").forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(term));});
