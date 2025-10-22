// Properties and methods 

let bike = {
    color: "red",
    speed: 50,
    isMoving: false,

    // name of method : function() { ... }
    start: function() { 
        this.isMoving = true;
        console.log("Bike started moving."); 
    }   
}




console.log(bike.color);  // Accessing property

console.log(bike["speed"])


bike.start();  // Calling method


// set new property
bike.gear = 5;
console.log(bike.gear);

bike; 

// There are 4 ways of creating objects in JavaScript

// 1. Object Literal -> Simgleton object
let objLiteral = {}
console.log(objLiteral);
console.log(typeof(objLiteral));

