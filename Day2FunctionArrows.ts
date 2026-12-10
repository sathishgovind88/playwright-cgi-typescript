function verifyDefaultValues(name:string, age:number = 30): number{
    console.log(name);
    return age;
}
console.log(verifyDefaultValues("Alice",60)); // Should print "Alice" and return 30

function verifyOptionalValues(name:string, age:number): number{
    console.log(name);
    return age? age : 30;
}
console.log(verifyDefaultValues("Optional",80)); // Should print "Alice" and return 30

const verifyDefaultValuesArrow = (name:string, age:number = 50): number => {
    console.log(name);
    return age;
}
console.log(verifyDefaultValuesArrow("Bob Arrow")); // Should print "Bob" and return 50

const verifyReturnAddArrow  = (a:number, b:number): number => a + b;
console.log(verifyReturnAddArrow(5, 10)); // Should return 15

const verifyEligible = (age:number): String => age >= 18 ? "Eligible" : "Not Eligible";
console.log(verifyEligible(15));
console.log(verifyEligible(20));

(function (age:number){
    console.log("Age")
})(25);