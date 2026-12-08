// Dynamic Blog Posts
// BridgeLabz ASSIGNMENT-09 — Question 8
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

$("#add-post").on("click",()=>$("#posts").append("<article class='post'>New post</article>"));$("#feature-post").on("click",()=>$("#posts").prepend("<article class='post featured'>Featured post</article>"));$("#remove-post").on("click",()=>$("#posts .post").last().remove());$("#posts").on("click",".post",function(){$(this).toggleClass("highlight");});
