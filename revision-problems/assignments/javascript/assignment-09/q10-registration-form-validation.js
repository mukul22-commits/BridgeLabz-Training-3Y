// Registration Form Validation
// BridgeLabz ASSIGNMENT-09 — Question 10
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

$("#registration").on("submit",function(event){event.preventDefault();const name=$("#name").val().trim(),email=$("#email").val().trim(),password=$("#password").val();const validEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);let valid=true;$("#registration input").css("border-color","");if(!name){$("#name").css("border-color","red");valid=false;}if(!validEmail){$("#email").css("border-color","red");valid=false;}if(password.length<8){$("#password").css("border-color","red");valid=false;}$("#status").text(valid?"Registration details are valid.":"Please correct the highlighted fields.");});
