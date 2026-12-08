"use strict";
// Q1: Product class, discount, formatted details and price filtering.
class Product {
  constructor(id, name, price, category) { Object.assign(this, { id, name, price, category }); }
  applyDiscount(percent) { if (percent < 0 || percent > 100) throw new RangeError("Discount must be 0–100"); this.price *= 1 - percent / 100; }
  getDetails() { return `#${this.id} ${this.name} | ${this.category} | ₹${this.price.toFixed(2)}`; }
}
const products = [new Product(1,"Keyboard",1499,"Accessories"),new Product(2,"Mouse",799,"Accessories"),new Product(3,"Monitor",8999,"Displays")];
products[0].applyDiscount(10);
console.table(products.filter(p=>p.price>1000).map(p=>({id:p.id,name:p.name,price:p.price.toFixed(2)})));
