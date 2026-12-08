"use strict";
function Person(name){this.name=name;}Person.prototype.getName=function(){return this.name;};
function Student(name,branch){Person.call(this,name);this.branch=branch;}Student.prototype=Object.create(Person.prototype);Student.prototype.constructor=Student;Student.prototype.getStudentDetails=function(){return `${this.getName()} studies ${this.branch}.`;};
const a=new Student("Mukul","CSE - Cyber Security & AI"),b=new Student("Asha","Computer Science");console.log(a.getStudentDetails(),b.getStudentDetails());console.log(Person.prototype.isPrototypeOf(a));
