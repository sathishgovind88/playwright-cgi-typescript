console.log("\n===== 2. Variables =====");

let age: number = 25; // can be reassigned
age = 26;

const country: string = "India"; // cannot be reassigned
//country = "USA";              // ❌ Error: Cannot assign to 'country'

var oldStyle = "avoid var"; // function-scoped, avoid in modern code

let city = "Mumbai"; // type inference: TS knows city is a string
//city = 100;               // ❌ Error: number is not assignable to string

// Block scope with let
if (true) {
  let insideBlock = "only visible here";
  console.log(insideBlock);
}
//console.log(insideBlock); // ❌ Error: not defined outside the block

console.log(age, country, oldStyle, city);
