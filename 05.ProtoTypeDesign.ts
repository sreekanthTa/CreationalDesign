// Defination: Prototype Design Pattern
// The Prototype pattern is a creational design pattern that allows creating new objects by copying existing ones, known as prototypes. 
// This pattern is particularly useful when the process of creating a new object is costly or complex, and you want to create new objects by cloning existing ones.

// Without Prototype Pattern

class WithoutPrototype {
    private name: string;
    private age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

const withoutPrototype = new WithoutPrototype("Sreekanth", 30);
const withoutPrototypeClone = new WithoutPrototype(withoutPrototype.name, withoutPrototype.age);

// What is the issue with this code?
// if we want to create a new object with the same properties as the existing object, we need to create a new object and set the properties manually, which is not good for maintainability and readability

// SOL: Prototype Pattern

interface Prototype {
    clone(): Prototype;
}

class WithPrototype implements Prototype {
    private name: string;
    private age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    clone(): WithPrototype {
        return new WithPrototype(this.name, this.age);
    }
}

const withPrototype = new WithPrototype("Sreekanth", 30);
const withPrototypeClone = withPrototype.clone();
    //   withPrototypeClone.name = "Sreekanth Clone"; // we can change the properties of the cloned object without affecting the original object

// What is the issue with this code?
// we can create a new object by cloning the existing object, which is good for maintainability and readability



// 1️⃣ Directly Creating New Objects

// When to Use:

// When you always want to start fresh with a new instance.

// Simple object creation — when the object doesn't need to be based on another object.

// When you don't have a template object from which you want to clone.

// Limitations:

// Each time you create a new object, you have to manually initialize all its properties.

// If object creation is complex (for example, initializing multiple components, doing calculations, or fetching data), the process is repeated unnecessarily each time.

// No easy way to reproduce the object later with the same state.



// 2️⃣ Using the Prototype Pattern

// The Prototype Pattern solves this by allowing you to clone an existing object and modify the clone, instead of recreating the object from scratch.

// When to Use the Prototype Pattern:

// When object creation is expensive (e.g., multiple components, database calls) and you want to reuse the same base object to avoid redoing the setup.

// When you have a prototype object (template) that represents a valid object and you want to clone it instead of creating it from scratch.

// When creating multiple objects with similar configurations (but slight variations).

// Advantages of the Prototype Pattern:

// Efficiency: You avoid expensive operations like creating or initializing the object repeatedly.

// Instead of recreating a complex object from scratch, you just copy the template and modify it.

// Flexibility: You can easily make variations of an object without needing to change your object creation code.

// You can modify the cloned object's properties (e.g., change color, model, etc.) independently, while the prototype remains the same.

// Clean Code: Instead of having to repeat object creation logic in multiple places, you centralize the prototype object and just clone it when needed.