// Product Highlight
// BridgeLabz ASSIGNMENT-09 — Question 2
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

$(".product").on("click",function(){$(this).toggleClass("selected");});$(".product").on("mouseenter",function(){$(this).find(".details").stop(true,true).slideDown();}).on("mouseleave",function(){$(this).find(".details").stop(true,true).slideUp();});$(".product[data-stock='0']").on("click",()=>alert("This product is out of stock."));
