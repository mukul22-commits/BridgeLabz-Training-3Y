"use strict";
// Q6: Prototype chain Person -> Faculty -> Professor.
function Person(name){this.name=name;}
Person.prototype.introduce=function(){return `My name is ${this.name}.`;};
function Faculty(name,department){Person.call(this,name);this.department=department;}
Faculty.prototype=Object.create(Person.prototype);Faculty.prototype.constructor=Faculty;
Faculty.prototype.teach=function(){return `I teach in ${this.department}.`;};
function Professor(name,department,subject){Faculty.call(this,name,department);this.subject=subject;}
Professor.prototype=Object.create(Faculty.prototype);Professor.prototype.constructor=Professor;
Professor.prototype.research=function(){return `My research area is ${this.subject}.`;};
const professor=new Professor("Dr. Meera Rao","Computer Science","Artificial Intelligence");
console.log(professor.introduce());console.log(professor.teach());console.log(professor.research());
console.log("All prototype links:",professor instanceof Professor,professor instanceof Faculty,professor instanceof Person);
