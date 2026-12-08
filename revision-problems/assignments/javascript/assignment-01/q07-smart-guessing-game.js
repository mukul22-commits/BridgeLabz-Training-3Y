// Assignment 1, Q7: Smart Guessing Game
"use strict";
const secretNumber = Math.floor(Math.random() * 50) + 1;
const userGuess = 27; // Test value; replace with a number from 1 to 50.
if (!Number.isInteger(userGuess) || userGuess < 1 || userGuess > 50) {
  console.log("Enter a whole number from 1 to 50.");
} else if (userGuess === secretNumber) {
  console.log("Correct guess!");
} else if (Math.abs(userGuess - secretNumber) <= 3) {
  console.log("Very close!");
} else if (userGuess > secretNumber) {
  console.log("Too high");
} else {
  console.log("Too low");
}
console.log(`Secret number (debug): ${secretNumber}`);