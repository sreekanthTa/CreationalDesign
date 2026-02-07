//Defination: Builder Design Pattern
//The Builder pattern is a creational design pattern that allows constructing complex objects step by step. 
// It separates the construction of a complex object from its representation,
//  allowing the same construction process to create different representations.

//Without Builder Pattern

class WithoutBuilder{
    private name: string
    private age: number
    private address: string

    constructor(name: string, age: number, address: string){
        this.name = name
        this.age = age
        this.address = address
    }
}

const withoutBuilder = new WithoutBuilder("Sreekanth", 30, "Hyderabad")

//What is the issue with this code?
// if we want to create an object with only name and age, we need to pass empty string for address, 
// which is not good for readability and maintainability

// SOL: Builder Pattern
class WithBuilder {
    private name?: string;
    private age?: number;
    private address?: string;

    constructor(builder: WithBuilderBuilder) {
        this.name = builder.name;
        this.age = builder.age;
        this.address = builder.address;
    }
}

class WithBuilderBuilder {
    public name?: string = ""; // Here we maintina in builder class, so that we can set default values for the properties, and we can also make them optional
    public age?: number = 0;
    public address?: string;

    setName(name: string): WithBuilderBuilder {
        this.name = name;
        return this;
    }

    setAge(age: number): WithBuilderBuilder {
        this.age = age;
        return this;
    }

    setAddress(address: string): WithBuilderBuilder {
        this.address = address;
        return this;
    }

    build(): WithBuilder {
        return new WithBuilder(this);
    }
}

// Usage
const withBuilder = new WithBuilderBuilder()
    .setName("Sreekanth")
    .setAge(30) // Readability by method name, we can understand that we are setting age, and we can also set default values for the properties in the builder class, which is good for maintainability
    // .setAddress("Hyderabad") // optional!
    .build();
