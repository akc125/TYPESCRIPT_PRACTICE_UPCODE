"use strict";
class Student {
    constructor(name, age) {
        (this.name = name), (this.age = age);
    }
    display() {
        return "he is " + this.name + " his age is " + this.age;
    }
}
const studed1 = new Student("ajmal", 19);
console.log("stude1", studed1, studed1.display());
class Employee {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
}
// inheritance
class Teacher extends Employee {
    constructor(id, name, subject) {
        super(id, name);
        this.subject = subject;
    }
    message(em) {
        if (em instanceof Teacher) {
            console.log(em.name + " is a teacher teaches " + em.subject);
        }
        else if (em instanceof Driver) {
            console.log(em.name + " is a driver driving a " + em.vehicle);
        }
    }
}
class Driver extends Employee {
    constructor(id, name, vehicle) {
        super(id, name);
        this.vehicle = vehicle;
    }
}
const teacher1 = new Teacher(2, "salim", "maths");
console.log("teacher", teacher1);
const deriver1 = new Driver(3, "anver", "bus");
deriver1.name = "sabith";
deriver1.id = 5;
console.log("deriver1", deriver1);
const mes = teacher1.message(teacher1);
console.log("ms", mes);
// static // getter and setter
class Product {
    constructor() {
        this.price = 0;
    }
    set prices(val) {
        this.price = val;
    }
    get fullPrice() {
        return this.price;
    }
}
Product.names = "sbc";
const p1 = new Product();
p1.prices = 200;
console.log("names", Product.names, p1.fullPrice);
class Products {
    constructor(name, price) {
        (this.name = name), (this.price = price);
    }
}
class Sold extends Products {
    constructor(name, price, deliveryCharge) {
        super(name, price);
        this.deliveryCharge = deliveryCharge;
    }
    calculatePrice() {
        return this.price + this.deliveryCharge;
    }
}
const prod1 = new Sold("t-shirt", 430, 40);
console.log("deliveryCharge", prod1.calculatePrice());
class Sms {
    constructor(_reciver) {
        this.reciver = "";
        this.reciver = _reciver;
    }
    send(title, message) {
        console.log("Sms", title, message);
    }
}
class EmailSender {
    constructor(_reciver) {
        this.reciver = "";
        this.reciver = _reciver;
    }
    send(title, message) {
        console.log("EmailSender", title, message);
    }
}
class Order {
    constructor(_notification) {
        this.notification = _notification;
    }
    createOrder() {
        this.notification.send("Dear customer", "order created");
    }
}
let order1 = new Order(new EmailSender("akckl25@gmail.com"));
let order2 = new Order(new Sms("9656207607"));
order1.createOrder();
order2.createOrder();
var CustomerType;
(function (CustomerType) {
    CustomerType["customer"] = "customer";
    CustomerType["primeCustomer"] = "primeCustomer";
})(CustomerType || (CustomerType = {}));
var Role;
(function (Role) {
    Role[Role["USER"] = 0] = "USER";
    Role[Role["ADMIN"] = 1] = "ADMIN";
    Role[Role["GUEST"] = 2] = "GUEST";
})(Role || (Role = {}));
const currentRole = Role.ADMIN;
