// E-Commerce Product Manager
// BridgeLabz ASSIGNMENT-04 — Question 1
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

class Product{constructor(id,name,price,category){Object.assign(this,{id,name,price,category});}applyDiscount(rate){this.price*=1-rate;}details(){return `${this.name} (${this.category}) - ₹${this.price.toFixed(2)}`;}}
const products=[new Product(1,"Keyboard",1499,"Accessories"),new Product(2,"Mouse",799,"Accessories")];products[0].applyDiscount(.1);console.log(products.filter(p=>p.price>1000).map(p=>p.details()));
