"use strict";
if(!Array.prototype.myMap){Object.defineProperty(Array.prototype,"myMap",{value:function(callback,thisArg){if(this==null)throw new TypeError("myMap called on null or undefined");if(typeof callback!=="function")throw new TypeError("callback must be a function");const source=Object(this),length=source.length>>>0,result=new Array(length);for(let i=0;i<length;i++){if(i in source)result[i]=callback.call(thisArg,source[i],i,source);}return result;},writable:true,configurable:true});}
console.log([1,2,3].myMap(n=>n*2));console.log(["a","b"].myMap((v,i)=>`${i}:${v}`));
