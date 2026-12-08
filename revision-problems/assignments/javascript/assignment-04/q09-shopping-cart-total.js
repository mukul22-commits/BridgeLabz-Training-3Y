"use strict";
// Q9: Cart total and coupon validation (SAVE20 or DISC10).
class Cart {
  constructor(){this.items=[];}
  addItem(name,price,quantity=1){if(!name||!Number.isFinite(price)||price<0||!Number.isInteger(quantity)||quantity<1)throw new Error("Invalid cart item");this.items.push({name,price,quantity});}
  getTotal(){return this.items.reduce((sum,item)=>sum+item.price*item.quantity,0);}
  applyCoupon(code){if(!/^(SAVE20|DISC10)$/.test(code))throw new Error("Coupon must be SAVE20 or DISC10");const discount=code==="SAVE20"?.20:.10;return {subtotal:this.getTotal(),discountPercent:discount*100,finalTotal:this.getTotal()*(1-discount)};}
}
const cart=new Cart();cart.addItem("Notebook",250,2);cart.addItem("Pen",40,3);console.log(cart.applyCoupon("SAVE20"));
