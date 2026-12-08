// jQuery noConflict Widgets
// BridgeLabz ASSIGNMENT-09 — Question 9
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const legacy=$.noConflict(true);legacy(function($){$(".widget").on("click",function(){$(this).addClass("active").siblings().removeClass("active");});$(".tooltip-target").on("mouseenter",function(){$(this).attr("title","Helpful information");});});
