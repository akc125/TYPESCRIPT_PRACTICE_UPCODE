class Student {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    (this.name = name), (this.age = age);
  }
  display() {
    return "he is " + this.name + " his age is " + this.age;
  }
}

const studed1 = new Student("ajmal", 18);

console.log("stude1", studed1, studed1.display());

class Employee {
  readonly id: number;
  name: string;
  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }
}
// inheritance
class Teacher extends Employee {
  subject: string;
  constructor(id: number, name: string, subject: string) {
    super(id, name);
    this.subject = subject;
  }
  message(em: Employee) {
    if (em instanceof Teacher) {
      console.log(em.name + " is a teacher teaches " + em.subject);
    } else if (em instanceof Driver) {
      console.log(em.name + " is a driver driving a " + em.vehicle);
    }
  }
}
class Driver extends Employee {
  vehicle: string;
  constructor(id: number, name: string, vehicle: string) {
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
  static names: string;
  private price: number = 0;
  set prices(val: any) {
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

abstract class Products {
  name: string;
  price: number;
  constructor(name: string, price: number) {
    (this.name = name), (this.price = price);
  }
  abstract calculatePrice(): number;
}

class Sold extends Products {
  deliveryCharge: number;
  constructor(name: string, price: number, deliveryCharge: number) {
    super(name, price);
    this.deliveryCharge = deliveryCharge;
  }
  calculatePrice(): number {
    return this.price + this.deliveryCharge;
  }
}

const prod1 = new Sold("t-shirt", 430, 40);
console.log("deliveryCharge", prod1.calculatePrice());

interface Book {
  name: string;
  price: number;
}

interface BookDatas extends Book {
  name: string;
  price: number;
  year?: string;
}

interface Inotification {
  reciver: string;
  send(title: string, message: string): void;
}

class Sms implements Inotification {
  reciver: string = "";
  constructor(_reciver: string) {
    this.reciver = _reciver;
  }
  send(title: string, message: string): void {
    console.log("Sms", title, message);
  }
}
class EmailSender implements Inotification {
  reciver: string = "";
  constructor(_reciver: string) {
    this.reciver = _reciver;
  }
  send(title: string, message: string): void {
    console.log("EmailSender", title, message);
  }
}

class Order {
  notification: Inotification;
  constructor(_notification: Inotification) {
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

enum CustomerType {
  customer = "customer",
  primeCustomer = "primeCustomer",
}
enum Role {
  USER,
  ADMIN,
  GUEST,
}

const currentRole: Role = Role.ADMIN;

type BookDataType = {
  name: string;
  price: number;
  year?: string;
};
