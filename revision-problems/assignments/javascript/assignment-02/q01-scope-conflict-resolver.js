"use strict";
const bonus = 5000;
function calculateSalary(isPermanent) {
  const salary = 40000;
  console.log({ isPermanent, salary, bonus, totalSalary: salary + (isPermanent ? bonus : 0) });
}
calculateSalary(true); calculateSalary(false);
console.log("Global bonus remains:", bonus);