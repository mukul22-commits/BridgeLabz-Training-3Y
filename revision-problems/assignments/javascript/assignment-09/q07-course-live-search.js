// Course Live Search
// BridgeLabz ASSIGNMENT-09 — Question 7
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

$("#search").on("keyup",function(){const term=$(this).val().toLowerCase();let count=0;$(".course").each(function(){const match=$(this).text().toLowerCase().includes(term);$(this).toggle(match);if(match){count++;$(this).css("background-color","#fff3bf");}else{$(this).css("background-color","");}});$("#count").text(count+" courses found");});$("#clear").on("click",()=>{$("#search").val("").trigger("keyup");});
