"use strict";
// Q6: Five employees, annual salary, bonus and company payout via reduce().
class Employee {
  constructor(id,name,department,salary){Object.assign(this,{id,name,department,salary:Number(salary)});}
  getAnnualSalary(){return this.salary*12;}
  applyBonus(percent){if(percent<0)throw new RangeError("Bonus cannot be negative");return this.getAnnualSalary()*(1+percent/100);}
}
const employees=[new Employee(1,"Asha","Engineering",50000),new Employee(2,"Ravi","Finance",62000),new Employee(3,"Mina","HR",45000),new Employee(4,"Kabir","Support",38000),new Employee(5,"Neha","Engineering",72000)];
console.table(employees.map(employee=>({name:employee.name,department:employee.department,annualSalary:employee.getAnnualSalary(),withBonus:employee.applyBonus(10)})));
console.log("Total annual payout:",employees.reduce((total,employee)=>total+employee.getAnnualSalary(),0).toFixed(2));
