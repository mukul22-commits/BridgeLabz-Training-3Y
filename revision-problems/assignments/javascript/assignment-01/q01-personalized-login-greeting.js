// Assignment 1, Q1: Personalized Login Greeting
"use strict";
const userName = "Mukul";
const currentHour = new Date().getHours();
let greeting;
if (currentHour < 12) greeting = "Good Morning";
else if (currentHour <= 17) greeting = "Good Afternoon";
else greeting = "Good Evening";
console.log(`${greeting} ${userName}!`);