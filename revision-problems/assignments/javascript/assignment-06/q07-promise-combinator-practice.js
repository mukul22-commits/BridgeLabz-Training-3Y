// Promise Combinator Practice
// BridgeLabz ASSIGNMENT-06 — Question 7
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const jobs=[Promise.resolve("profile"),Promise.resolve("orders"),Promise.resolve("alerts")];Promise.all(jobs).then(results=>console.log("All complete:",results));Promise.any([Promise.reject("offline"),Promise.resolve("cache hit")]).then(console.log);
