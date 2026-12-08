// FAQ Accordion
// BridgeLabz ASSIGNMENT-09 — Question 3
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

$(".question").on("click",function(){$(this).next(".answer").slideToggle();}).on("mouseenter",function(){$(this).addClass("highlight");}).on("mouseleave",function(){$(this).removeClass("highlight");}).on("dblclick",function(){$(".answer").slideUp();});
