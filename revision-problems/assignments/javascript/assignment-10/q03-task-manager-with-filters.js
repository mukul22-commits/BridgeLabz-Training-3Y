"use strict";
// Q3: jQuery AJAX filters via query parameters; checkbox changes use PATCH.
const API="http://localhost:3003/tasks";
function loadTasks(){const filter=$("#filter").val();const params={};if(filter==="completed")params.completed=true;else if(filter!=="all")params.priority=filter;$("#status").text("Loading tasks…");$.ajax({url:API,method:"GET",data:params,dataType:"json"}).done(tasks=>{const html=tasks.map(task=>`<li class="task"><label><input type="checkbox" data-id="${task.id}" ${task.completed?"checked":""}> <span>${$("<div>").text(task.title).html()}</span></label><span class="badge ${task.priority}">${task.priority}</span></li>`).join("");$("#tasks").html(html||"<li>No tasks found.</li>");$("#status").text(`${tasks.length} task(s) shown.`);}).fail(()=>$("#status").text("Could not load tasks. Start JSON Server on port 3003."));}
$("#filter").on("change",loadTasks);
$("#tasks").on("change","input[data-id]",function(){const checkbox=this,completed=checkbox.checked;checkbox.disabled=true;$.ajax({url:`${API}/${checkbox.dataset.id}`,method:"PATCH",contentType:"application/json",data:JSON.stringify({completed})}).done(()=>loadTasks()).fail(()=>{checkbox.checked=!completed;$("#status").text("Could not update task status.");}).always(()=>{checkbox.disabled=false;});});
loadTasks();
