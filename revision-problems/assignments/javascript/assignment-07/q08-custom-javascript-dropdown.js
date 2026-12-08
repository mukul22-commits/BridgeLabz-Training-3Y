// Custom JavaScript Dropdown
// BridgeLabz ASSIGNMENT-07 — Question 8
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const select=document.querySelector(".custom-select");select.querySelector("button").addEventListener("click",()=>{const expanded=select.querySelector("button").getAttribute("aria-expanded")==="true";select.querySelector("button").setAttribute("aria-expanded",String(!expanded));select.querySelector("ul").hidden=expanded;});select.querySelectorAll("[role=option]").forEach(option=>option.addEventListener("click",()=>{select.querySelector("button").textContent=option.textContent;select.querySelector("ul").hidden=true;select.querySelector("button").setAttribute("aria-expanded","false");}));
