// Custom Form Builder
// BridgeLabz ASSIGNMENT-04 — Question 4
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

class FormBuilder{constructor(fields){this.fields=fields;}render(){return this.fields.map(f=>({label:f.label,type:f.type,required:Boolean(f.required)}));}}
const form=new FormBuilder([{label:"Full name",type:"text",required:true},{label:"Email",type:"email",required:true},{label:"Phone",type:"tel"}]);console.table(form.render());
