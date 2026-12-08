// Employee Management System
// BridgeLabz ASSIGNMENT-04 — Question 6
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

class Employee{constructor(id,name,monthlySalary){Object.assign(this,{id,name,monthlySalary});}annualSalary(){return this.monthlySalary*12;}}
const staff=[new Employee(1,"Asha",50000),new Employee(2,"Ravi",62000)];staff.forEach(e=>console.log(e.name,e.annualSalary()));
