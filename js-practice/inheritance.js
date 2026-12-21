// //in js, everything is an object
// const p1 = {
//   fname: "Kartik",
//   lname: "Joshi",
//   getfullname() {
//     return `${this.fname} ${this.lname}`;
//   },
// };

// const p2 = Object.create(p1);

// p2.__proto__.fname = "Hacked"

// console.log("p1 is = ", p1);
// console.log("p2 is = ", p2.__proto__.fname);

// let fname = "Kartik Joshi";

// console.log(fname.__proto__);
// console.log(fname.at(2));

// const p1 = {
//   xp1: "hello",
// };

// const p2 = {
//   xp2: "world",
// };

// class Student {
//   constructor() {
//     this.name = "KJ";
//   }

//   getName() {
//     return this.name;
//   }
// }

// let s1 = new Student();
// let s2 = new Student({ __proto__: Student.prototype });
















//prototypical inheritance

const p1 = {
  fname: "Kartik",
  lname: "Joshi",

  greet() {
    return `${this.fname} ${this.lname}`;
  },
};

const p2 = Object.create(p1);

p2.__proto__.fname = "Aryan 💖 Ritu";

// console.log(p1)
console.log(p2.fname);




// In JS, everything is a object

var a = "KJ";

console.log(a.__proto__)

// string/boolean/number -> object -> onject -> null

class Student {
  constructor(fname) {
    this.fname = fname
  }

  greet() {
    return `${this.fname}`
  }
}

let s1 = new Student("KJ")
console.log(s1.__proto__.__proto__)

// s1 oject -> Student class -> object -> null




// OOPs

// 4 main pillers of oops

// Inheritance 
// abstraction
// polymorphism
// encapsulation


