// Arrow Function and this
// BridgeLabz ASSIGNMENT-05 — Question 3
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const person={name:"Mukul",showName(){return this.name;},showNameArrow:()=>this.name};console.log("Method:",person.showName());console.log("Arrow captures outer this:",person.showNameArrow());
