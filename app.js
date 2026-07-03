//  Print Numbers 1 to N, (where N value is taken from user)

console.log("Numbers 1 to N")

var userentered = prompt("Enter A Number to start counting")
for (var i = 1; i <= userentered;) {
    console.log(i)
    i++
}

console.log("")

// Sum of First N Numbers

console.log("Sum of first N Numbers");


var userentered = prompt("Enter a number for sum")
var sum = 0
for (var i = 1; i <= userentered; i++) { 
    sum = sum + i
}
console.log(sum);


console.log("")


// SIMPLE FACTORIAL PROGRAM
console.log("Simple fictorial");


var userentered = prompt("Enter a number for simple factorial program")
var sum = 1
for (var i = 1; i <= userentered; i++) { 
    sum = sum * i
}
console.log(sum);



console.log("")



// SUM OF EVEN NUMBERS
console.log("Sum of even numbers");


var userEntered = prompt("Enter a number to Sum even numbers");
var sum = 0;

for (var i = 2; i <= userEntered; i += 2) {
    sum = sum + i;
}
console.log(sum);
