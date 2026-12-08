// Employee Inheritance
// BridgeLabz ASSIGNMENT-08 — Question 4
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

class Employee{constructor(name,salary){this.name=name;this.salary=salary;}annualSalary(){return this.salary*12;}}class Manager extends Employee{constructor(name,salary,teamSize){super(name,salary);this.teamSize=teamSize;}summary(){return `${this.name} manages ${this.teamSize} people; annual salary ₹${this.annualSalary()}`;}}console.log(new Manager("Asha",80000,6).summary());
