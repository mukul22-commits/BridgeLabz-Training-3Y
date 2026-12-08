// JSON Record Parser
// BridgeLabz ASSIGNMENT-03 — Question 9
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const lines=['{"user":"Asha","age":"21"}','{"user":"Ravi"}','not-json','{"user":"Mina","age":"16"}'];const clean=[],errors=[];
lines.forEach((line,index)=>{try{const record=JSON.parse(line);if(!record.user||record.age===undefined)throw new Error("Missing user or age");record.age=Number(record.age);if(!Number.isFinite(record.age))throw new Error("Invalid age");clean.push(record);}catch(error){errors.push({line:index+1,message:error.message});}});
console.log("Valid:",clean);console.log("Under 18:",clean.filter(x=>x.age<18));console.log("Errors:",errors);
