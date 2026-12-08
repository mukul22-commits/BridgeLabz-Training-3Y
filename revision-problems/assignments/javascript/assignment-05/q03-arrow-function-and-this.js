"use strict";
// Q3: An arrow function does not receive its own this; it captures the surrounding this.
// Therefore user.showNameArrow() cannot read user.name and returns undefined.
const user={name:"Mukul Sharma",showNameArrow:()=>this.name};
console.log("Arrow function result (undefined is expected):",user.showNameArrow());
// Fix: use a normal method so this refers to the object that calls the method.
user.showName=function(){return this.name;};
console.log("Normal function result:",user.showName());
