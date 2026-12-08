// Live Character Counter
// BridgeLabz ASSIGNMENT-07 — Question 2
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const field=document.querySelector("#message"),counter=document.querySelector("#counter"),limit=100;field.addEventListener("input",()=>{if(field.value.length>limit)field.value=field.value.slice(0,limit);const left=limit-field.value.length;counter.textContent=`${left} characters remaining`;counter.dataset.state=left===0?"limit":left<=20?"warning":"normal";});document.querySelector("#reset").addEventListener("click",()=>{field.value="";field.dispatchEvent(new Event("input"));});
