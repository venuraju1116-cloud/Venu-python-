// TASK 1

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// TASK 2

for (let i = 10; i >= 1; i--) {
    console.log(i);
}


//TASK 3

for (let i = 1; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}

// TASK 4

for (let i = 1; i <= 20; i++) {
    if (i % 2 != 0) {
        console.log(i);
    }
}

// TASK 5
//let num = Number(prompt("Enter a number:"));

//for (let i = 1; i <= 10; i++) {
 //   console.log(num + " x " + i + " = " + (num * i));
//}

// TASK 6

let i = 10;

while (i >= 1) {
    console.log(i);
    i--;
}

// TASK 7

let i2 = 1;
let sum = 0;

while (i2 <= 10) {
    sum = sum + i2;
    i2++;
}

console.log(sum);

//TASK 8

let i3 = 1;

do {
    console.log(i3);
    i3++;
} while (i3 <= 5);

// TASK 9

let a = 10;

do {
    console.log(a);
    a++;
} while (a <= 5);

// TASK 10

let name = "javascript";

for (let char of name) {
    console.log(char);
}

// TASK 11

let fruits = ["apple", "orange", "banana", "mango", "grapes"];

for (let fruit of fruits) {
    console.log(fruit);
}

// TASK 12

let students = ["kajol", "Anushka", "SHALINI", "katrina", "jhanvi"];

for (let student of students) {
    console.log("Student: " + student);
}

// TASK 13

let employee = {
    name: "venu",
    age: 23,
    role: "Developer",
    city: "bangalore"
};

for (let key in employee) {
    console.log(key, employee[key]);
}

// TASK 14

let product = {
    productName: "Laptop",
    price: 50000,
    brand: "Dell",
    category: "Electronics",
    stock: 10
};

for (let key in product) {
    console.log(key, product[key]);
}

// TASK  15

function welcome() {
    console.log("Welcome to JavaScript");
}

welcome();
welcome();
welcome();

console.clear();


// TASK 16

function greet(name) {
    console.log("Hello " + name);
}

greet("Suraj");
greet("Revanth");
greet("deepu");

// TASK 17

function student(name, age, department) {
    console.log(name);
    console.log(age);
    console.log(department);
}

student("AMRUTHA", 25, "IT");
student("Priya", 22, "CSE");
student("VENU", 24, "ECE");

// TASK 18

function add(a, b) {
    return a + b;
}

let result1 = add(10, 20);

console.log(result1);

// TASK 19

function salary(amount) {
    return amount;
}

let result = salary(50000);

console.log(result);

// TASK 20

function bonus(salary, bonusAmount) {
    return salary + bonusAmount;
}

let total = bonus(50000, 5000);

console.log(total);

// TASK 21

function employee1(name, role = "Developer") {
    console.log(name);
    console.log(role);
}

employee1("Arun");
employee1("Priya", "Designer");

// TASK 22

function square(number) {
    return number * number;
}

console.log(square(2));
console.log(square(3));
console.log(square(4));
console.log(square(5));
console.log(square(6));

// TASK 23

let calculate = function(a, b) {
    return a + b;
};

console.log(calculate(10, 20));

// TASK 24

let multiply = (a, b) => {
    return a * b;
};

console.log(multiply(5, 4));

// TASK 25

function test() {

    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;

        console.log(a);
        console.log(b);
        console.log(c);
    }

    console.log(a);
}

test();

// TASK 26

console.log(a1);

var a1 = 10;

// TASK 27

//console.log(b);

//let b = 20;

// TASK 28

//console.log(c);

//const c = 30;

// TASK 29
// IIFE 1

(function() {
    console.log("Welcome to JavaScript");
})();

// IIFE 2

(function(product, discount) {
    console.log(product + " has " + discount + "% discount");
})("Laptop", 10);

// TASK 30

function welcome() {
    console.log("Welcome");
}

function execute(callback) {
    callback();
}

execute(welcome);

// TASK 31

function* cashback() {
    yield "10% cashback";
    yield "20% cashback";
    yield "30% cashback";
    yield "Better luck next time";
}

let result2 = cashback();

for (let value of result2) {
    console.log(value);
}

// TASK 32 EMPLOYEE MANAGEMENT CONSOLE
//   FINAL MINI PROJECT


// Employee data

let employees = [
    {
        name: "Venu G",
        age: 23,
        department: "IT",
        role: "Developer",
        salary: 40000
    },
    {
        name: "Priyanka",
        age: 24,
        department: "Electronics",
        role: "Supervisior",
        salary: 35000
    },
    {
        name: "Shalinii",
        age: 21,
        department: "Finance",
        role: "Manager",
        salary: 50000
    }
];


// 1. for...of - Print every employee

for (let employee of employees) {
    console.log(employee);
}


// 2. for...in - Print keys and values

for (let employee of employees) {
    for (let key in employee) {
        console.log(key + " : " + employee[key]);
    }
}


// 3. Function - Display employee information

function displayEmployee(employee) {
    console.log("Name: " + employee.name);
    console.log("Age: " + employee.age);
    console.log("Department: " + employee.department);
    console.log("Role: " + employee.role);
    console.log("Salary: " + employee.salary);
}


// 4. Function parameters

for (let employee of employees) {
    displayEmployee(employee);
}


// 5. Return - Get employee salary

function getSalary(employee) {
    return employee.salary;
}

console.log("saanvi Salary: " + getSalary(employees[0]));


// 6. Condition - Salary >= 40000

for (let employee of employees) {
    if (employee.salary >= 40000) {
        console.log(employee.name + " has salary 40000 or more");
    }
}


// 7. Arrow function

let add1 = (a, b) => {
    return a + b;
};

console.log("Addition: " + add1(10, 20));


// 8. Generator - Employee Benefits

function* benefits() {
    yield "Medical Insurance";
    yield "Transport";
    yield "Food Allowance";
    yield "Bonus";
}

let employeeBenefits = benefits();

for (let benefit of employeeBenefits) {
    console.log(benefit);
}