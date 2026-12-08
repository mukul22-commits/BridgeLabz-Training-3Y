"use strict";
// Q9: ES6 class inheritance equivalent to the Person -> Student prototype pattern.
class Person { constructor(name){this.name=name;} getName(){return this.name;} }
class Student extends Person { constructor(name,branch){super(name);this.branch=branch;} getStudentDetails(){return `${this.getName()} studies ${this.branch}.`;} }
const student=new Student("Mukul","CSE - Cyber Security & AI");
console.log(student.getStudentDetails());
console.log("Student extends Person:",student instanceof Student && student instanceof Person);
