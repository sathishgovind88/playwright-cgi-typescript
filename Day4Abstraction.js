"use strict";
class employee {
    name = "";
    constructor(name) {
        this.name = name;
    }
}
class Developer extends employee {
    calSalary() {
        return 20000;
    }
}
let develop = new Developer("Sathish");
console.log(develop.calSalary);
console.log(develop.name);
