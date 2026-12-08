"use strict";
// Q4: FormBuilder renders configured controls with innerHTML and reads submitted values.
class FormBuilder {
  constructor(fields,root){this.fields=fields;this.root=root;}
  render(){this.root.innerHTML=`<form id="generatedForm">${this.fields.map((field,index)=>{const id=`field-${index}`;return `<label for="${id}">${field.label}</label><input id="${id}" name="${field.name}" type="${field.type}" ${field.required?"required":""}>`;}).join("")}<button type="submit">Submit</button></form><pre id="formOutput" aria-live="polite"></pre>`;this.root.querySelector("form").addEventListener("submit",event=>{event.preventDefault();const values=this.getFormData();this.root.querySelector("#formOutput").textContent=JSON.stringify(values,null,2);});}
  getFormData(){return Object.fromEntries(new FormData(this.root.querySelector("form")));}
}
if(typeof document!=="undefined"){const root=document.querySelector("#formBuilder");if(root)new FormBuilder([{name:"username",label:"Username",type:"text",required:true},{name:"email",label:"Email",type:"email",required:true},{name:"phone",label:"Phone",type:"tel"}],root).render();}
