// Movie Ticket Booking
// BridgeLabz ASSIGNMENT-04 — Question 5
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

const booking={movie:"Interstellar",seats:["A1","A2"],email:"guest@example.com"};const email=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function validateBooking(b){if(!b.movie||!b.seats.length||!email.test(b.email))throw new Error("Invalid booking details");return {...b,total:b.seats.length*180};}console.log(validateBooking(booking));
