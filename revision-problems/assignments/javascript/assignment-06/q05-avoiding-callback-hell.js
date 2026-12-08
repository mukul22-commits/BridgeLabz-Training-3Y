// Avoiding Callback Hell
// BridgeLabz ASSIGNMENT-06 — Question 5
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const step=(label,ms)=>new Promise(resolve=>setTimeout(()=>{console.log(label);resolve(label);},ms));step("Validate input",200).then(()=>step("Save record",200)).then(()=>step("Send confirmation",200)).catch(console.error);
