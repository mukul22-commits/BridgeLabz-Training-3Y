// Shopping Cart Total
// BridgeLabz ASSIGNMENT-04 — Question 9
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

class Cart{constructor(){this.items=[];}add(name,price,quantity=1){if(price<0||quantity<1)throw new Error("Invalid cart item");this.items.push({name,price,quantity});}total(){return this.items.reduce((sum,item)=>sum+item.price*item.quantity,0);}}
const cart=new Cart();cart.add("Book",499,2);cart.add("Pen",30,3);console.log("Cart total:",cart.total());
