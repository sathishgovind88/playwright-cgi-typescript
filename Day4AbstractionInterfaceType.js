"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class employee {
    name = "";
    constructor(name) {
        this.name = name;
    }
}
class Developer extends employee {
    calSalary() {
        console.log(30000);
    }
}
let develop = new Developer("Sathish");
develop.calSalary();
console.log(develop.name);
class tester {
    id = 101;
    name = "Sathish";
    Salary = 10000;
    displayEmployeeDetails() {
        console.log(this.id);
        console.log(this.Salary);
    }
}
let testerDetails = new tester();
testerDetails.displayEmployeeDetails();
class typeClass {
    name = "Sathish";
    id = 201;
    Salary = 20000;
    typeid = 301;
    typename = "Govind";
    displayEmployeeDetails() {
        console.log("Employee type details");
    }
}
const empVerify = {
    empId: 201,
    empName: "Sathish"
};
//# sourceMappingURL=Day4AbstractionInterfaceType.js.map