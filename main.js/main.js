// Step 1: Parent Class Animal
class Animal {
    constructor(name, sound) {
        this.name = name;
        this.sound = sound;
    }
    
    makeSound() {
        console.log(`${this.name} says ${this.sound}`);
    }
}

// Step 2: Dog class extends Animal
class Dog extends Animal {
    constructor(name, sound) {
        super(name, sound);
    }
    
    fetch() {
        console.log(`${this.name} is fetching the ball!`);
    }
}

// Step 3: Cat class extends Animal
class Cat extends Animal {
    constructor(name, sound) {
        super(name, sound);
    }
    
    scratch() {
        console.log(`${this.name} is scratching the sofa!`);
    }
}

// Step 4: Objects banao aur call karo
let d1 = new Dog("Sheru", "Bhow Bhow");
d1.makeSound(); // Inherited method
d1.fetch();     // Dog ka apna method

console.log("---");

let c1 = new Cat("Miu", "Meow");
c1.makeSound(); // Inherited method
c1.scratch();   // Cat ka apna method