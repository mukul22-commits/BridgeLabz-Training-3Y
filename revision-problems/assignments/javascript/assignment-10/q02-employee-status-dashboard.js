// Employee Status Dashboard
// BridgeLabz ASSIGNMENT-10 — Question 2
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

function loadEmployees(){const request=new XMLHttpRequest();request.open("GET","http://localhost:3002/employees");request.onload=()=>{if(request.status!==200)return;const employees=JSON.parse(request.responseText);$("#employees").html(employees.map(e=>`<label>${e.name}<input type="checkbox" data-id="${e.id}" ${e.status==="active"?"checked":""}></label>`).join(""));};request.send();}$("#employees").on("change","input",function(){const status=this.checked?"active":"inactive";$.ajax({url:"http://localhost:3002/employees/"+this.dataset.id,method:"PATCH",contentType:"application/json",data:JSON.stringify({status})});});loadEmployees();
