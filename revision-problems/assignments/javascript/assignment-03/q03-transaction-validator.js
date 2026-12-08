// Transaction Validator
// BridgeLabz ASSIGNMENT-03 — Question 3
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

class TransactionError extends Error{}
const transactions=[{id:1,amount:500},{id:2,amount:-20},{id:3,amount:120}];const valid=[],invalid=[];
for(const tx of transactions){try{if(!Number.isFinite(tx.amount)||tx.amount<=0)throw new TransactionError("Amount must be positive");valid.push(tx);}catch(error){invalid.push({id:tx.id,error:error.message});}}
console.log({valid,invalid,successCount:valid.length,failureCount:invalid.length});
