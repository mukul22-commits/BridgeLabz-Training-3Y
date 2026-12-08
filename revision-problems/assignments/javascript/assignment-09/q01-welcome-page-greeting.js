// Welcome Page Greeting
// BridgeLabz ASSIGNMENT-09 — Question 1
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

$("#greeting").text("Good " + (new Date().getHours()<12?"Morning":new Date().getHours()<17?"Afternoon":"Evening") + ", " + ($("#visitor").val()||"Guest") + "!");$("#change-greeting").on("click",()=>$("#greeting").text("Keep learning. Small steps create great results."));$("#toggle-welcome").on("click",()=>$("#welcome").toggle());$("#greeting").on("click",()=>alert("Welcome!"));
