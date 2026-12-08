// Assignment 2, Q10: Departmental Employee Evaluator
"use strict";
const departments = [["HR", 72], ["Finance", 88], ["Tech", 95], ["Support", 63]];
const report = [];
for (const [department, score] of departments) {
  let performance;
  if (score >= 90) performance = "Excellent";
  else if (score >= 75) performance = "Good";
  else if (score >= 60) performance = "Average";
  else performance = "Needs Improvement";
  report.push({ department, score, performance });
}
console.table(report);