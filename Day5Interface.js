"use strict";
// ---------------------------------------------------------------------
// 7. OBJECTS
// ---------------------------------------------------------------------
console.log("\n===== 7. Objects =====");
// Inline object type
const student = {
    name: "Karan",
    age: 20,
};
student.grade = "A";
console.log(student);
const laptop = { id: 1, name: "Laptop", price: 55000, inStock: true };
// laptop.id = 2; // ❌ Error: id is read-only
laptop.price = 52000;
console.log(laptop);
// Object with a method
const calculator = {
    value: 0,
    add(n) {
        this.value += n;
        return this;
    },
    subtract(n) {
        this.value -= n;
        return this;
    },
};
console.log("chained:", calculator.add(10).subtract(3).value);
// Destructuring & spread
const { name: productName, price } = laptop;
console.log(productName, price);
const updatedLaptop = { ...laptop, price: 50000 };
console.log(updatedLaptop);
// Looping through an object
for (const [key, val] of Object.entries(laptop)) {
    console.log(`${key}: ${val}`);
}
console.log("keys  :", Object.keys(laptop));
console.log("values:", Object.values(laptop));
// Index signature (dynamic keys)
const phoneBook = {};
phoneBook["Ravi"] = "98765-43210";
phoneBook["Meera"] = "91234-56789";
console.log(phoneBook);
// Array of objects
const products = [
    { id: 1, name: "Pen", price: 10, inStock: true },
    { id: 2, name: "Bag", price: 800, inStock: false },
    { id: 3, name: "Book", price: 250, inStock: true },
];
const available = products.filter((p) => p.inStock).map((p) => p.name);
console.log("In stock:", available);
