// Prototype Chain Demonstration
// BridgeLabz ASSIGNMENT-05 — Question 6
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

function Animal(name){this.name=name;}Animal.prototype.describe=function(){return this.name+" is an animal";};function Dog(name,breed){Animal.call(this,name);this.breed=breed;}Dog.prototype=Object.create(Animal.prototype);Dog.prototype.constructor=Dog;const dog=new Dog("Bruno","Labrador");console.log(dog.describe(),dog.breed);
