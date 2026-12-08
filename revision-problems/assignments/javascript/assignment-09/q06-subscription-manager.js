// Subscription Manager
// BridgeLabz ASSIGNMENT-09 — Question 6
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

$("#subscribe").on("click",()=>{$("#status").text("Notifications enabled.");});$("#unsubscribe").on("click",()=>{$("#status").text("Notifications disabled.");});$("#topics").on("click",".topic",function(){$(this).toggleClass("subscribed");});$("#add-topic").on("click",()=>$("#topics").append('<button class="topic">New topic</button>'));
