// Image Gallery Modal
// BridgeLabz ASSIGNMENT-07 — Question 5
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

document.querySelectorAll("[data-image]").forEach(image=>image.addEventListener("click",()=>{const dialog=document.querySelector("#preview");dialog.querySelector("img").src=image.src;dialog.showModal();}));document.querySelector("#close-preview").addEventListener("click",()=>document.querySelector("#preview").close());
