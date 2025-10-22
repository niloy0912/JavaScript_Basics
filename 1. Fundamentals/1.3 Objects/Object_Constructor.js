// 2. Object Constructor -> Regular Java Object 
// define a constructor, eg: 

function Car(name, colour) {
    this.name = name;
    this.colour = colour;
}

// instantiate an object
let myCar = new Car("Toyota", "blue");
console.log(myCar);
console.log(typeof(myCar));

// alternative way
let myCar2 = new Object();
myCar2.name = "Honda";
myCar2.colour = "black";
console.log(myCar2);
console.log(typeof(myCar2));

