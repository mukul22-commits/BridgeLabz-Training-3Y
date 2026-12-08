// Callback Refactoring Practice
// BridgeLabz ASSIGNMENT-05 — Question 9
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

function loadProfile(callback){setTimeout(()=>callback(null,{name:"Asha",role:"Developer"}),100);}loadProfile((error,profile)=>{if(error){console.error(error);}else{console.log("Loaded profile:",profile);}});
