// Assignment 1, Q10: Citizen Eligibility Validator
"use strict";
const age = 22;
const isCitizen = true;
let outcome;
if (isCitizen && age >= 18 && age <= 20) {
  // The narrower 18–20 rule is checked before the broader adult-citizen rule.
  outcome = "Eligible to vote only.";
} else if (isCitizen && age >= 21) {
  outcome = "Eligible for all services.";
} else if (!isCitizen && age >= 18) {
  outcome = "Only age criteria met.";
} else {
  outcome = "Not eligible yet.";
}
console.log(outcome);