// Assignment 1, Q9: Random Math Quiz Generator
"use strict";
const firstNumber = Math.floor(Math.random() * 20) + 1;
const secondNumber = Math.floor(Math.random() * 20) + 1;
const operators = ["+", "-", "*", "/"];
const operator = operators[Math.floor(Math.random() * operators.length)];
let answer;
switch (operator) {
  case "+": answer = firstNumber + secondNumber; break;
  case "-": answer = firstNumber - secondNumber; break;
  case "*": answer = firstNumber * secondNumber; break;
  case "/": answer = (firstNumber / secondNumber).toFixed(2); break;
  default: throw new Error("Unsupported operator");
}
console.log(`Question: ${firstNumber} ${operator} ${secondNumber}`);
console.log(`Correct answer: ${answer}`);