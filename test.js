"use strict";
class Circle {
    constructor(name, color, description, radius) {
        this._name = name;
        this._color = color;
        this._description = description;
        this._radius = radius;
    }
    get name() {
        return this._name;
    }
    set name(value) {
        this._name = value;
    }
    get color() {
        return this._color;
    }
    set color(value) {
        this._color = value;
    }
    get description() {
        return this._description;
    }
    set description(value) {
        this._description = value;
    }
    get radius() {
        return this._radius;
    }
    set radius(value) {
        this._radius = value;
    }
    calculateArea() {
        return Math.PI * this._radius * this._radius;
    }
}
class Rectangle {
    constructor(name, color, description, length, width) {
        this._name = name;
        this._color = color;
        this._description = description;
        this._length = length;
        this._width = width;
    }
    get name() {
        return this._name;
    }
    set name(value) {
        this._name = value;
    }
    get color() {
        return this._color;
    }
    set color(value) {
        this._color = value;
    }
    get description() {
        return this._description;
    }
    set description(value) {
        this._description = value;
    }
    get length() {
        return this._length;
    }
    set length(value) {
        this._length = value;
    }
    get width() {
        return this._width;
    }
    set width(value) {
        this._width = value;
    }
    calculateArea() {
        return this._length * this._width;
    }
}
const circle = new Circle("Circle", "Red", "A round shape", 7);
console.log(`Shape: ${circle.name}`);
console.log(`Color: ${circle.color}`);
console.log(`Description: ${circle.description}`);
console.log(`Area: ${circle.calculateArea().toFixed(2)}\n`);
const rectangle = new Rectangle("Rectangle", "Blue", "A rectangular shape", 10, 5);
console.log(`Shape: ${rectangle.name}`);
console.log(`Color: ${rectangle.color}`);
console.log(`Description: ${rectangle.description}`);
console.log(`Area: ${rectangle.calculateArea()}`);
