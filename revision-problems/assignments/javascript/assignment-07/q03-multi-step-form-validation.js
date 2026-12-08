// Multi-Step Form Validation
// BridgeLabz ASSIGNMENT-07 — Question 3
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const steps=[...document.querySelectorAll("[data-step]")];let current=0;function showStep(index){steps.forEach((step,i)=>step.hidden=i!==index);current=index;}document.querySelector("#next").addEventListener("click",()=>{const input=steps[current].querySelector("input");if(input&& !input.reportValidity())return;showStep(Math.min(current+1,steps.length-1));});document.querySelector("#back").addEventListener("click",()=>showStep(Math.max(current-1,0)));showStep(0);
