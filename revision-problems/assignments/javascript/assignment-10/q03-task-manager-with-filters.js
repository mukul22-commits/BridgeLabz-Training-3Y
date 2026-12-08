// Task Manager With Filters
// BridgeLabz ASSIGNMENT-10 — Question 3
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

let tasks=[];function render(){const filter=$("#filter").val();$("#tasks").html(tasks.filter(t=>filter==="all"||t.status===filter).map(t=>`<li>${t.title} — ${t.status}</li>`).join(""));}$.getJSON("http://localhost:3003/tasks").done(data=>{tasks=data;render();});$("#filter").on("change",render);
