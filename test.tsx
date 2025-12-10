interface Shape {
  name: string;
  color: string;
  description: string;

  calculateArea(): number;
}


class Circle implements Shape {
  private _name: string;
  private _color: string;
  private _description: string;
  private _radius: number;

  constructor(name: string, color: string, description: string, radius: number) {
    this._name = name;
    this._color = color;
    this._description = description;
    this._radius = radius;
  }

 
  get name(): string {
    return this._name;
  }

  set name(value: string) {
    this._name = value;
  }

  get color(): string {
    return this._color;
  }

  set color(value: string) {
    this._color = value;
  }

  get description(): string {
    return this._description;
  }

  set description(value: string) {
    this._description = value;
  }

  get radius(): number {
    return this._radius;
  }

  set radius(value: number) {
    this._radius = value;
  }

  
  calculateArea(): number {
    return Math.PI * this._radius * this._radius;
  }
}


class Rectangle implements Shape {
  private _name: string;
  private _color: string;
  private _description: string;
  private _length: number;
  private _width: number;

  constructor(name: string, color: string, description: string, length: number, width: number) {
    this._name = name;
    this._color = color;
    this._description = description;
    this._length = length;
    this._width = width;
  }

 
  get name(): string {
    return this._name;
  }

  set name(value: string) {
    this._name = value;
  }

  get color(): string {
    return this._color;
  }

  set color(value: string) {
    this._color = value;
  }

  get description(): string {
    return this._description;
  }

  set description(value: string) {
    this._description = value;
  }

  get length(): number {
    return this._length;
  }

  set length(value: number) {
    this._length = value;
  }

  get width(): number {
    return this._width;
  }

  set width(value: number) {
    this._width = value;
  }

  
  calculateArea(): number {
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