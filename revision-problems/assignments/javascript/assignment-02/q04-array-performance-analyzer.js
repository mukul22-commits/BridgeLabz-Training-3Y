// Assignment 2, Q4: Array Performance Analyzer
"use strict";
const scores = Array.from({ length: 8 }, () => Math.floor(Math.random() * 71) + 30);
const highest = Math.max(...scores);
const lowest = Math.min(...scores);
const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
const passed = scores.filter(score => score >= 50);
const report = scores.map((score, index) => ({ student: index + 1, score, result: score >= 50 ? "Pass" : "Needs improvement" }));
console.table(report);
console.log({ scores, highest, lowest, average: average.toFixed(2), passedCount: passed.length });