"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// ---------------------------------------------------------------------
// 3. DATA TYPES, OPERATORS, CONDITIONAL STATEMENTS, LOOPS
// ---------------------------------------------------------------------
console.log("\n===== 3a. Data Types =====");
let username = "Ravi";
let marks = 88.5;
let isPassed = true;
let nothing = null;
let notAssigned = undefined;
let anything = 10; // turns off type checking (avoid)
anything = "now a string";
let unknownValue = "safer than any";
if (typeof unknownValue === "string") {
    console.log(unknownValue.toUpperCase()); // must check type first
}
let id = 101; // union type
id = "EMP101";
let point = [10, 20]; // tuple
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
let favColor = Color.Green;
console.log(username, marks, isPassed, nothing, notAssigned, anything, id, point, Color[favColor]);
console.log("\n===== 3b. Operators =====");
const a = 10, b = 3;
console.log("Arithmetic:", a + b, a - b, a * b, a / b, a % b, a ** b);
console.log("Comparison:", a > b, a < b, a === 10, a !== b);
console.log("Logical   :", a > 5 && b > 5, a > 5 || b > 5, !(a > 5));
let counter = 5;
counter += 2; // assignment operators
counter++;
console.log("Assignment:", counter);
const resultStatus = marks >= 40 ? "Pass" : "Fail"; // ternary
console.log("Ternary   :", resultStatus);
const nickname = null;
console.log("Nullish ??:", nickname ?? "No nickname");
console.log("\n===== 3c. Conditional Statements =====");
const score = 72;
if (score >= 90) {
    console.log("Grade A");
}
else if (score >= 70) {
    console.log("Grade B");
}
else {
    console.log("Grade C");
}
const day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Other day");
}
console.log("\n===== 3d. Loops =====");
for (let i = 1; i <= 3; i++) {
    console.log("for loop:", i);
}
let n = 1;
while (n <= 3) {
    console.log("while loop:", n);
    n++;
}
let m = 1;
do {
    console.log("do-while loop:", m);
    m++;
} while (m <= 3);
const fruits = ["Apple", "Mango", "Banana"];
for (const fruit of fruits)
    console.log("for...of:", fruit); // values
for (const index in fruits)
    console.log("for...in:", index); // keys/indexes
for (let i = 1; i <= 10; i++) {
    if (i === 2)
        continue; // skip 2
    if (i === 5)
        break; // stop at 5
    console.log("break/continue:", i);
}
//# sourceMappingURL=demo2.js.map