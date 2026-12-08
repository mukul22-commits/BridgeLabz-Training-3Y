// College Timetable Viewer
// BridgeLabz ASSIGNMENT-10 — Question 5
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

fetch("http://localhost:3005/timetable").then(r=>{if(!r.ok)throw new Error("Timetable request failed");return r.json();}).then(rows=>{document.querySelector("#timetable").innerHTML=rows.map(row=>`<tr><td>${row.day}</td><td>${row.time}</td><td>${row.course}</td><td>${row.instructor}</td></tr>`).join("");}).catch(error=>document.querySelector("#status").textContent=error.message);
