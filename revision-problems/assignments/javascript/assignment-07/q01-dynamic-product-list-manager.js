// Dynamic Product List Manager
// BridgeLabz ASSIGNMENT-07 — Question 1
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const list=document.querySelector("#products");document.querySelector("#add").addEventListener("click",()=>{const input=document.querySelector("#new-product");if(!input.value.trim())return;const li=document.createElement("li");li.textContent=input.value;const del=document.createElement("button");del.textContent="Delete";del.dataset.action="delete";li.append(del);list.append(li);input.value="";});list.addEventListener("click",event=>{if(event.target.dataset.action==="delete")event.target.closest("li").remove();});
