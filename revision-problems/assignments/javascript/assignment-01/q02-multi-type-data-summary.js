// Assignment 1, Q2: Multi-Type Data Summary
"use strict";
const entries = [
  { label: "Name", value: "Aarav" },
  { label: "Age", value: 21 },
  { label: "Enrolled", value: true },
  { label: "Subjects", value: ["HTML", "CSS"] },
  { label: "Profile", value: { city: "Mathura" } },
  { label: "Middle name", value: null },
  { label: "Optional note", value: undefined }
];
const report = entries.map(({ label, value }) => ({
  label,
  value: value === undefined ? "undefined" : JSON.stringify(value),
  type: value === null ? "null" : Array.isArray(value) ? "array" : typeof value
}));
console.table(report);