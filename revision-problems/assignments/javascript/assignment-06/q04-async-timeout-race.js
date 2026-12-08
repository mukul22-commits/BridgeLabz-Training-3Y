// Async Timeout Race
// BridgeLabz ASSIGNMENT-06 — Question 4
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const slowTask=ms=>new Promise(resolve=>setTimeout(()=>resolve(`Completed in ${ms}ms`),ms));Promise.race([slowTask(800),slowTask(1500)]).then(console.log);
