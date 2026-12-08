// Assignment 2, Q1: Scope Conflict Resolver
"use strict";
const bonus = 5000; // Global bonus value is not changed by calculateSalary.
function calculateSalary(isPermanent) {
  const salary = 40000; // Local to this function call.
  const totalSalary = salary + (isPermanent ? bonus : 0);
  console.log({ isPermanent, salary, bonus, totalSalary });
}
calculateSalary(true);
calculateSalary(false);
console.log("Global bonus remains:", bonus);