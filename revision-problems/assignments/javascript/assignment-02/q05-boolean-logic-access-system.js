// Assignment 2, Q5: Boolean Logic Access System
"use strict";
function checkSecurity({ isDoorLocked, isWindowClosed, isAlarmOn, isOwnerInside }) {
  const secure = isAlarmOn && isDoorLocked && isWindowClosed && isOwnerInside;
  console.log(secure ? "Secure" : "Unsafe");
}
checkSecurity({ isDoorLocked: true, isWindowClosed: true, isAlarmOn: true, isOwnerInside: true });
checkSecurity({ isDoorLocked: true, isWindowClosed: false, isAlarmOn: true, isOwnerInside: true });