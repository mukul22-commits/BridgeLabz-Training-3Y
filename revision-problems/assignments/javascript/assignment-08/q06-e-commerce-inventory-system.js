// E-Commerce Inventory System
// BridgeLabz ASSIGNMENT-08 — Question 6
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

class Inventory{constructor(){this.stock=new Map();}add(item,quantity){this.stock.set(item,(this.stock.get(item)||0)+quantity);}sell(item,quantity){const available=this.stock.get(item)||0;if(quantity>available)throw new Error("Insufficient stock");this.stock.set(item,available-quantity);}report(){console.table([...this.stock].map(([item,quantity])=>({item,quantity})));}}const inventory=new Inventory();inventory.add("Keyboard",8);inventory.sell("Keyboard",2);inventory.report();
