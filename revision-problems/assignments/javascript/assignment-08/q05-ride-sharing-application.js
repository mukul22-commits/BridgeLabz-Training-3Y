// Ride-Sharing Application
// BridgeLabz ASSIGNMENT-08 — Question 5
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

class Ride{constructor(distanceKm,rate){this.distanceKm=distanceKm;this.rate=rate;}fare(){return this.distanceKm*this.rate;} }const ride=new Ride(12,18);console.log("Estimated fare:",ride.fare());
