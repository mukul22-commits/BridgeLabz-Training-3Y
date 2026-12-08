// Fitness App Analytics
// BridgeLabz ASSIGNMENT-08 — Question 9
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const sessions=[{steps:4000,calories:180},{steps:6500,calories:260},{steps:8200,calories:330}];const totals=sessions.reduce((acc,s)=>({steps:acc.steps+s.steps,calories:acc.calories+s.calories}),{steps:0,calories:0});console.log({totals,averageSteps:totals.steps/sessions.length});
