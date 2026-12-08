"use strict";
// Q5: Student inherits Person; prototype methods are shared through the prototype chain.
function Person(name){this.name=name;}
Person.prototype.getName=function(){return this.name;};
function Student(name,branch){Person.call(this,name);this.branch=branch;}
Student.prototype=Object.create(Person.prototype);
Student.prototype.constructor=Student;
Student.prototype.getStudentDetails=function(){return `${this.getName()} studies ${this.branch}.`;};
const studentA=new Student("Mukul","CSE - Cyber Security & AI");
const studentB=new Student("Asha","Computer Science");
console.log(studentA.getStudentDetails(),studentB.getStudentDetails());
console.log("Student inherits Person:",Person.prototype.isPrototypeOf(studentA));
