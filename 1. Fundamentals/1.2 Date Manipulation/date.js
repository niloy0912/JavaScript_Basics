// Date manipulation in JavaScript
// Example of a user's birthday

let birthday = new Date(1985, 9, 22);
let birthdayMonth = birthday.getMonth(); 
let birthdayDate = birthday.getDate();



// Get current date information
let now = new Date();
let currentMonth = now.getMonth();
let currentDate = now.getDate();


// display message if its user's birthday
if (birthdayMonth === currentMonth && birthdayDate === currentDate) {
    console.log("Happy Birthday!");
}
else {
    console.log("Today is not your birthday.");
}




// UTC Time example (See docs if needed) 

let utDate = now.getUTCDate();
console.log(utDate);




// Formating dates
// Use Intl class to format dates

let current = new Date("2 February 2024");
console.log(current);

let mewCurrent = Intl.DateTimeFormat().format(current);
console.log(mewCurrent);
