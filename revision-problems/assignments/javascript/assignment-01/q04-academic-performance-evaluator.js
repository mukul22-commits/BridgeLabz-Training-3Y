// Assignment 1, Q4: Academic Performance Evaluator
"use strict";
const marks = [88, 91, 76, 84, 95]; // Replace with five subject marks (0–100).
if (marks.length !== 5 || marks.some(mark => !Number.isFinite(mark) || mark < 0 || mark > 100)) {
  throw new Error("Enter exactly five valid marks between 0 and 100.");
}
const total = marks.reduce((sum, mark) => sum + mark, 0);
const average = total / marks.length;
const percentage = (total / 500) * 100;
let result;
if (marks.some(mark => mark < 35)) result = "Detained";
else if (percentage >= 85) result = "Promoted with Distinction";
else if (percentage >= 50) result = "Promoted";
else result = "Detained";
console.log({ marks, total, average, percentage: percentage.toFixed(2) + "%", result });