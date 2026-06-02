

// Equality Operators
let a = 10;
let b = "10";

console.log("a == b:", a == b);
console.log("a === b:", a === b);
console.log("a != b:", a != b);
console.log("a !== b:", a !== b);

// Modulus Operator
let num = 17;
console.log("Remainder:", num % 2);

// Comparison Operator
let num1 = 25;
let num2 = 15;

if (num1 > num2) {
    console.log("Greater Number:", num1);
} else {
    console.log("Greater Number:", num2);
}

// Logical AND
let age = 16;
let marks = 80;

console.log("Eligible:", age >= 15 && marks >= 50);

// Logical OR
let rain = false;
let umbrella = true;

console.log("Can Go Outside:", rain || umbrella);

// Logical NOT
let isStudent = true;

console.log("Not Student:", !isStudent);

// Assignment Operators
let x = 10;

x += 5;
x *= 2;
x -= 4;

console.log("Final Value of x:", x);