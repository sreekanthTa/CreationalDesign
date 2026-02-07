
// Car classes
class SUV {
    drive() { console.log("Driving SUV"); }
}

class Sedan {
    drive() { console.log("Driving Sedan"); }
}

// Client code directly creates cars
const suv = new SUV();
const sedan = new Sedan();

suv.drive();   // Driving SUV
sedan.drive(); // Driving Sedan

// Problem: If we want to add a new car type, e.g., HatchBack
// we have to edit this client code everywhere
class HatchBack {
    drive() { console.log("Driving HatchBack"); }
}

// Now client code has to change
const hatch = new HatchBack();
hatch.drive();


// What is the issue with this code?
// If we want to add new car type, we need to change the client code, which is not good for open closed principle

// Issues here:

// Client code is tightly coupled to concrete classes (SUV, Sedan, HatchBack).

// Violates Open/Closed Principle → every new car type requires changing client code.

// No central place for creation logic.


// SOL: Factory Pattern

// Step 1: Car interface
interface Car {
    drive(): void;
}

// Step 2: Concrete cars
class SUVCar implements Car {
    drive() { console.log("Driving SUV"); }
}

class SedanCar implements Car {
    drive() { console.log("Driving Sedan"); }
}

class HatchBackCar implements Car {
    drive() { console.log("Driving HatchBack"); }
}

// Step 3: Factory method
class CarFactory {
    static createCar(carType: string): Car {
        switch(carType) {
            case "SUV": return new SUVCar();
            case "Sedan": return new SedanCar();
            case "HatchBack": return new HatchBackCar();
            default: throw new Error("Invalid car type");
        }
    }
}

// Step 4: Client code
const cars: Car[] = [
    CarFactory.createCar("SUV"),
    CarFactory.createCar("Sedan"),
    CarFactory.createCar("HatchBack")
];

cars.forEach(car => car.drive());


// Benefits of Factory Pattern:

// Encapsulates object creation logic in one place (CarFactory).

// Client code depends on abstractions (Car interface) rather than concrete classes.

// Adding new car types only requires changes in the factory, not client code.
