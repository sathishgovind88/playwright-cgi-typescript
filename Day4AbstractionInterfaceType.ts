abstract class employee{
    name:String ="";

    constructor(name:String){
        this.name = name;
    }
    abstract calSalary(): void;
}

class Developer extends employee{       
    calSalary(): void {
        console.log(30000);
    }
}  


let develop = new Developer("Sathish");
develop.calSalary();
console.log(develop.name);

interface interemployee{
    readonly id : number;
    name: String;
    Salary: number;

    displayEmployeeDetails(): void;
}

class tester implements interemployee{
    id =101;
    name = "Sathish";
    Salary = 10000;

    displayEmployeeDetails(): void {
        console.log(this.id);
        console.log(this.Salary);
    }
}

let testerDetails = new tester();
testerDetails.displayEmployeeDetails();

type typeEmployee ={
    typename:String ,
    typeid: number;
}  

class typeClass implements interemployee, typeEmployee {
    name = "Sathish";
    id = 201;
    Salary = 20000;
    typeid = 301;
    typename = "Govind";

    displayEmployeeDetails(): void {
        console.log("Employee type details");
    }
}

type employname = {
    empName: String;    
}

type employId = {
    empId: number;
}

type empDetails= employId | employname;

const empVerify: empDetails ={
    empId: 201,
    empName: "Sathish"
}

