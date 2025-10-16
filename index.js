let prompt = require("prompt-sync")();

// Temperature Status
let temperature = parseInt(prompt("What is the Temperature: "));
let result1 = (temperature > 30)? console.log("Hot"): console.log("Normal");

// Discount Eligibility
let amount = parseInt(prompt("What is the purchase amount: "));
let discount = (amount * 1.1);
let result2 = (amount >= 100)? console.log(discount.toFixed(0)): console.log(amount);

// Ticket Price
let age1 = parseInt(prompt("What is your age: "));
let young = 8;
let old = 15;
let price = (age1 < 12)? console.log("The ticket price is $" + young): console.log("The ticket price is $" + old);

// Weekend Check
let day = prompt("What day is it: ");
let check = (day === "Saturday" || day === "Sunday")? console.log("It is the weekend."): console.log("It is the weekday");

// Age Category(Nested)
let age2 = prompt("What is your age: ");
let result3 = (age2 < 13)? console.log("Child"):
    (age2 < 20)? console.log("Teen"): 
    (age2 < 60)? console.log("Adult"): console.log("Senior");