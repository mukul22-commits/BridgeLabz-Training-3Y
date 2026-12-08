// Order Retry Mechanism
// BridgeLabz ASSIGNMENT-06 — Question 8
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

async function retry(operation,attempts=3){let lastError;for(let i=1;i<=attempts;i++){try{return await operation();}catch(error){lastError=error;console.warn(`Attempt ${i} failed`);}}throw lastError;}let tries=0;retry(async()=>{tries++;if(tries<2)throw new Error("Temporary failure");return "Order processed";}).then(console.log).catch(console.error);
