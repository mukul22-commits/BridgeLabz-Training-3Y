// Employee Hierarchy
// BridgeLabz ASSIGNMENT-09 — Question 5
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

$(".manager").on("click",function(){$(this).siblings(".employee").toggleClass("highlight");});$(".employee").on("mouseenter",function(){$(this).next(".contact").stop(true,true).slideDown();}).on("mouseleave",function(){$(this).next(".contact").slideUp();});$(".department").on("click",function(){$(this).find(".employee").toggleClass("department-highlight");});
