function arrayDemo() {
    let products =  ["Laptop", "Smartphone", "Tablet", "Headphones", "Smartwatch"];

    console.log(products.push("Camera")); // Adds "Camera" to the end of the array and returns the new length
    console.log(products.pop()); // Should print the updated array with "Camera" included
    console.log(products.shift()); // Removes the first element ("Laptop") and returns it
    console.log(products.unshift("Desktop"));
    console.log(products.includes("Desktop")); // Should print the updated array with "Desktop" at the beginning
    console.log(products.indexOf("Tablet")); // Should print the index of "Tablet" in the array 
    console.log(products.slice(1, 3)); // Should print a new array containing elements from index 1 to 3
    console.log(products.splice(2, 1, "Monitor")); // Removes 1 element at index 2 and adds "Monitor" in its place
    console.log(products); // Should print the updated array with "Monitor" replacing "Tablet"  
    console.log(products.reduce((sum, product) => sum + ", " + product)); // Should print a string of all products separated by commas

    products.forEach((product) => {console.log(product)}); // Should print each product in the array on a new line

    let productPrice = [1000, 800, 600, 200, 300];
    let totalPrice = productPrice.reduce((total, price) => total + price, 0);
    console.log(totalPrice); // Should print the total price of all products
    console.log(productPrice.filter(price => price > 500)); // Should print an array of prices greater than 500 
    console.log(productPrice.map(price => price * 1.1)); // Should print an array of prices increased by 10%
    console.log(productPrice.sort((a, b) => a - b)); // Should print the prices sorted in ascending order
    console.log(productPrice.sort((a, b) => b - a)); // Should print the prices sorted in descending order
    console.log(productPrice.some(price => price > 1000)); // Should print true if any price is greater than 1000
    console.log(productPrice.every(price => price > 100)); // Should print true if all prices are greater than 100
}

function arrayObjectsDemo() {
    let products = [
        { name: "Laptop", price: 1000 },
        { name: "Smartphone", price: 800 },
        { name: "Tablet", price: 600 },
        { name: "Headphones", price: 200 },
        { name: "Smartwatch", price: 300 }
    ];
    console.log(products.length); // Should print the number of products in the array
    console.log(products.forEach(product => console.log(product.name + " - $" + product.price))); // Should print each product's name and price

    type typeProduct = { name: string, price: number, category?: string };
    let typeProducts: typeProduct[] = [
        { name: "Camera", price: 500, category: "Electronics" },
        { name: "Monitor", price: 400 },
        { name: "Keyboard", price: 100, category: "Accessories" },
        { name: "Mouse", price: 450 }
    ];

    console.log(typeProducts); // Should print the array of typeProduct objects
    console.log(typeProducts.splice(2, 1, { name: "Tablet", price: 600 })); // Should print the updated array with "Tablet" replacing "Keyboard"
}

//arrayObjectsDemo();
// arrayDemo();

class Product {
    itemName: string = "Samsung Galaxy S21";
    price: number = 1000;
    

    getItem(){
        console.log("print item Android")
    }
}

let prod = new Product();
prod.getItem();
console.log(prod.itemName);

class shopping extends Product{
    getShoppingCart(){
        console.log("print shopping orders ");
    }
}

let shop = new shopping()
shop.getShoppingCart();
shop.getItem();
console.log(shop.itemName);

class car {
    carName: String = "Baleno"

    constructor(carColor: String){
        console.log(carColor);
    }
}

let carColor = new car("Red Baleno");