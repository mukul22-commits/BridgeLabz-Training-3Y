// Product Discount System
// BridgeLabz ASSIGNMENT-08 — Question 3
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

function Product(name,price){this.name=name;this.price=price;}Product.prototype.discount=function(percent){return this.price*(1-percent/100);};const product=new Product("Monitor",12000);console.log(product.discount(15));
