"use strict";
// Q5: Validate name, email and a seat count from 1 to 10; show a booking object.
const bookingPatterns={name:/^[A-Za-z ]+$/,email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/};
function createBooking({name,email,seats}){const count=Number(seats);if(!bookingPatterns.name.test(name.trim()))throw new Error("Name must contain letters and spaces only.");if(!bookingPatterns.email.test(email))throw new Error("Enter a valid email address.");if(!Number.isInteger(count)||count<1||count>10)throw new Error("Seats must be a whole number from 1 to 10.");return {name:name.trim(),email,seats:count};}
if(typeof document!=="undefined"){const form=document.querySelector("#bookingForm");form?.addEventListener("submit",event=>{event.preventDefault();const output=document.querySelector("#ticket");try{const booking=createBooking(Object.fromEntries(new FormData(form)));output.textContent=`Booking confirmed\nName: ${booking.name}\nEmail: ${booking.email}\nSeats: ${booking.seats}`;output.className="success";}catch(error){output.textContent=error.message;output.className="error";}});}
else console.log(createBooking({name:"Asha Rao",email:"asha@example.com",seats:2}));
