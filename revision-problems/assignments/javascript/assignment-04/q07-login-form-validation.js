"use strict";
// Q7: Username >=5 chars; password >=8 with uppercase, lowercase, digit and special character.
function validateLogin(username,password){const errors=[];if(!/^.{5,}$/.test(username))errors.push("Username must contain at least 5 characters.");if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password))errors.push("Password must be at least 8 characters and include uppercase, lowercase, number and special character.");return errors;}
if(typeof document!=="undefined"){const form=document.querySelector("#loginForm");form?.addEventListener("submit",event=>{event.preventDefault();const data=Object.fromEntries(new FormData(form));const errors=validateLogin(data.username,data.password);document.querySelector("#loginResult").textContent=errors.join(" ")||"Login details are valid.";document.querySelector("#loginResult").className=errors.length?"error":"success";});}
else console.log(validateLogin("mukul_dev","SecurePass8!"));
