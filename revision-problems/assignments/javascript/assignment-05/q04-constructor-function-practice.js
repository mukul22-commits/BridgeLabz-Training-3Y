// Constructor Function Practice
// BridgeLabz ASSIGNMENT-05 — Question 4
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

function Car(brand,model){this.brand=brand;this.model=model;}Car.prototype.getDetails=function(){return `${this.brand} ${this.model}`;};const cars=[new Car("Toyota","Camry"),new Car("Honda","City")];cars.forEach(car=>console.log(car.getDetails()));
