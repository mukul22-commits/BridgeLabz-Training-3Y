// Movie Ticket Booking System
// BridgeLabz ASSIGNMENT-08 — Question 8
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

class TicketBooking{constructor(price){this.price=price;this.seats=new Set();}book(seat){if(this.seats.has(seat))throw new Error("Seat already booked");this.seats.add(seat);}total(){return this.seats.size*this.price;}}const show=new TicketBooking(250);show.book("A1");show.book("A2");console.log(show.total());
