// Callback to Promise Migration
// BridgeLabz ASSIGNMENT-06 — Question 3
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

function getUserCallback(callback){setTimeout(()=>callback(null,{id:1,name:"Asha"}),300);}function getUser(){return new Promise((resolve,reject)=>getUserCallback((error,data)=>error?reject(error):resolve(data)));}getUser().then(console.log).catch(console.error);
