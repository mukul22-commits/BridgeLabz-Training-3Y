// Banking Application
// BridgeLabz ASSIGNMENT-08 — Question 7
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

class BankAccount{#balance=0;deposit(amount){if(amount<=0)throw new Error("Deposit must be positive");this.#balance+=amount;}withdraw(amount){if(amount>this.#balance)throw new Error("Insufficient funds");this.#balance-=amount;}get balance(){return this.#balance;}}const account=new BankAccount();account.deposit(5000);account.withdraw(1200);console.log(account.balance);
