// Async Pipeline Debugger
// BridgeLabz ASSIGNMENT-06 — Question 10
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

async function pipeline(){const stages=["Discover","Validate","Process","Publish"];for(const stage of stages){await new Promise(resolve=>setTimeout(resolve,150));console.log(`✓ ${stage}`);}return "Delivery complete";}pipeline().then(console.log).catch(console.error);
