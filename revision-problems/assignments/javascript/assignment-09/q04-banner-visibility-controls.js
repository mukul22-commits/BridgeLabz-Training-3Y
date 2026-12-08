// Banner Visibility Controls
// BridgeLabz ASSIGNMENT-09 — Question 4
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

$("#hide").on("click",()=>$(".banner").hide());$("#show").on("click",()=>$(".banner").show());$("#slide").on("click",()=>$(".banner").slideToggle());$("#fade").on("click",()=>$(".banner").fadeToggle());let index=0;setInterval(()=>{$(".banner").eq(index).fadeOut(250);index=(index+1)%$(".banner").length;$(".banner").eq(index).fadeIn(250);},5000);
