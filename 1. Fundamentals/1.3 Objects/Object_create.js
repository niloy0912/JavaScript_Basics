// 3. Object.create() method
// create() uses a "prototype" (inheritance) object as an argument
// eg:
let dogProto = {
    bark: function() {
        console.log(this.sound)
    }   
}


let dog = Object.create(dogProto, { 'sound': {value: "Woof Woof"} } )
console.log(dog.bark());  //returns woof woof


let dog2 = Object.create(dogProto, { 'sound': {value: "Bow Bow"} } );
console.log(dog2.bark());  // returns bow bow

