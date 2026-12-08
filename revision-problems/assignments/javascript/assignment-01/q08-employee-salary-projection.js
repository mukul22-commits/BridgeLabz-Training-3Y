// Assignment 1, Q8: Employee Salary Projection
"use strict";
let salary = 45000;
const annualIncrementRate = 8;
const projection = [];
for (let year = 1; year <= 5; year += 1) {
  salary *= 1 + annualIncrementRate / 100;
  projection.push({ year, salary: Number(salary.toFixed(2)) });
}
console.table(projection);