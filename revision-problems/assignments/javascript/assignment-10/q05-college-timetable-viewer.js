"use strict";
// Q5: Fetch the selected day's timetable with ?day=... and render subject, faculty and time.
const daySelect=document.querySelector("#day"),body=document.querySelector("#timetable"),status=document.querySelector("#status");
async function loadTimetable(){const day=daySelect.value;status.textContent="Loading timetable…";body.innerHTML="";try{const response=await fetch(`http://localhost:3005/timetable?day=${encodeURIComponent(day)}`);if(!response.ok)throw new Error("Timetable request failed");const rows=await response.json();if(!rows.length){status.textContent="No classes today.";return;}body.innerHTML=rows.map(row=>`<tr><td>${row.time}</td><td>${row.subject}</td><td>${row.faculty}</td></tr>`).join("");status.textContent=`${rows.length} class(es) on ${day}.`;}catch(error){status.textContent=`${error.message}. Start JSON Server on port 3005.`;}}
daySelect.addEventListener("change",loadTimetable);loadTimetable();
