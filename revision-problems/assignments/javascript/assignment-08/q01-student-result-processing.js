// Student Result Processing
// BridgeLabz ASSIGNMENT-08 — Question 1
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

class Student{constructor(name,marks){this.name=name;this.marks=marks;}calculateAverage(){return this.marks.reduce((sum,mark)=>sum+mark,0)/this.marks.length;}grade(){const avg=this.calculateAverage();return avg>=90?"A":avg>=75?"B":avg>=60?"C":"F";}}const students=[new Student("Asha",[90,88,94]),new Student("Ravi",[78,80,75]),new Student("Mina",[55,61,58])];console.table(students.map(s=>({name:s.name,average:s.calculateAverage().toFixed(1),grade:s.grade()})));
