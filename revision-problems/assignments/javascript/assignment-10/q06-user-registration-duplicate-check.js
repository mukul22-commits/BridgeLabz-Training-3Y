// User Registration Duplicate Check
// BridgeLabz ASSIGNMENT-10 — Question 6
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

async function register(user){const existing=await axios.get("http://localhost:3006/users",{params:{email:user.email}});if(existing.data.length)throw new Error("Email already registered");const created=await axios.post("http://localhost:3006/users",user);return created.data;}register({name:"Asha",email:"asha@example.com"}).then(console.log).catch(error=>console.error(error.message));
