// Dynamic Data Parser
// BridgeLabz ASSIGNMENT-03 — Question 1
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const apiData=["25","true","false","NaN"," ","100px","3.14",null,undefined];
const valid=[],invalid=[];
for(const value of apiData){const number=Number(value);const row={original:value,number,boolean:Boolean(value),string:String(value)};if(value!==null&&value!==undefined&&String(value).trim()!==""&&Number.isFinite(number))valid.push(row);else invalid.push(row);}
console.table(valid);console.log("Invalid numeric values:");console.table(invalid);
