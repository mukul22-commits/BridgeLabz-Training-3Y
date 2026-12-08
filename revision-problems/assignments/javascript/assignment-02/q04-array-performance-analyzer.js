"use strict";
const scores = Array.from({length:8}, () => Math.floor(Math.random()*71)+30);
const average = scores.reduce((sum,score)=>sum+score,0)/scores.length;
console.table(scores.map((score,index)=>({student:index+1,score,result:score>=50?"Pass":"Needs improvement"})));
console.log({highest:Math.max(...scores),lowest:Math.min(...scores),average:average.toFixed(2),passed:scores.filter(score=>score>=50).length});