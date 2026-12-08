"use strict";
// Q8: Update the user object from form fields and render the updated object.
const user={name:"John",email:"john@mail.com",age:21};
function updateUserFromForm(data){user.name=data.name.trim();user.email=data.email.trim();user.age=Number(data.age);if(!user.name||!/^\S+@\S+\.\S+$/.test(user.email)||!Number.isInteger(user.age)||user.age<0)throw new Error("Enter valid name, email and age.");return {...user};}
if(typeof document!=="undefined"){const form=document.querySelector("#userForm");const output=document.querySelector("#userOutput");const render=()=>output.textContent=JSON.stringify(user,null,2);render();form?.addEventListener("submit",event=>{event.preventDefault();try{Object.assign(user,updateUserFromForm(Object.fromEntries(new FormData(form))));render();}catch(error){output.textContent=error.message;}});}
else console.log(updateUserFromForm({name:"Mukul",email:"mukul@example.com",age:"22"}));
