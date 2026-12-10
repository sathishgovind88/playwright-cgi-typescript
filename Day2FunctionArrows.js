"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function verifyDefaultValues(name, age = 30) {
    console.log(name);
    return age;
}
console.log(verifyDefaultValues("Alice", 60)); // Should print "Alice" and return 30
function verifyOptionalValues(name, age) {
    console.log(name);
    return age ? age : 30;
}
console.log(verifyDefaultValues("Optional", 80)); // Should print "Alice" and return 30
const verifyDefaultValuesArrow = (name, age = 50) => {
    console.log(name);
    return age;
};
console.log(verifyDefaultValuesArrow("Bob Arrow")); // Should print "Bob" and return 50
const verifyReturnAddArrow = (a, b) => a + b;
console.log(verifyReturnAddArrow(5, 10)); // Should return 15
const verifyEligible = (age) => age >= 18 ? "Eligible" : "Not Eligible";
console.log(verifyEligible(15));
console.log(verifyEligible(20));
(function (age) {
    console.log("Age");
})(25);
//# sourceMappingURL=Day2FunctionArrows.js.map