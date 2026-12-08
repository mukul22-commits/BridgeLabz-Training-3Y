// Multi-API Dashboard
// BridgeLabz ASSIGNMENT-10 — Question 4
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

Promise.all(["https://jsonplaceholder.typicode.com/users","https://jsonplaceholder.typicode.com/posts"].map(url=>fetch(url).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();}))).then(([users,posts])=>{console.log({users:users.length,posts:posts.length});}).catch(console.error);
