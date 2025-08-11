abstract class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    // Method thường
    getName(): string {
        return `Tên: ${this.name}`;
    }

    // Abstract method
    abstract makeSound(): void;
}

class Dog extends Animal {
    makeSound(): void {
        console.log("Gâu gâu");
    }
}

class Cat extends Animal {
    makeSound(): void {
        console.log("Meo meo");
    }
}

const dog = new Dog("Cún");
console.log(dog.getName()); // method thường -> dùng được luôn
dog.makeSound(); // abstract method -> lớp con tự triển khai

const cat = new Cat("Miu");
console.log(cat.getName());
cat.makeSound();
