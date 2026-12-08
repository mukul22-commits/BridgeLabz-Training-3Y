"use strict";
// Q8: Add myMap() to arrays with the same callback/index/array arguments as Array.map().
if(!Array.prototype.myMap){
  Object.defineProperty(Array.prototype,"myMap",{
    value:function(callback,thisArg){
      if(this==null)throw new TypeError("myMap called on null or undefined");
      if(typeof callback!=="function")throw new TypeError("callback must be a function");
      const source=Object(this);const length=source.length>>>0;const result=new Array(length);
      for(let index=0;index<length;index++){
        if(index in source)result[index]=callback.call(thisArg,source[index],index,source);
      }
      return result;
    },writable:true,configurable:true
  });
}
console.log([1,2,3].myMap(number=>number*2)); // [2, 4, 6]
console.log(["a","b"].myMap((value,index)=>`${index}:${value}`));
