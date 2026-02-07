// Concrete classes
// class WindowsButton {
//     click() { console.log("Clicking Windows Button"); }
// }

// class MacOSButton {
//     click() { console.log("Clicking MacOS Button"); }
// }

// class WindowsCheckbox {
//     check() { console.log("Checking Windows Checkbox"); }
// }

// class MacOSCheckbox {
//     check() { console.log("Checking MacOS Checkbox"); }
// }

// // Client code directly creates objects
// const btn1 = new WindowsButton();
// const cb1 = new WindowsCheckbox();

// btn1.click(); // Clicking Windows Button
// cb1.check();  // Checking Windows Checkbox

// // Later, we want MacOS UI
// const btn2 = new MacOSButton();
// const cb2 = new MacOSCheckbox();

// btn2.click(); // Clicking MacOS Button
// cb2.check();  // Checking MacOS Checkbox

// What is the issue with this code?
// Client code is tightly coupled to concrete classes (WindowsButton, MacOSButton, etc.). 
// If we want to switch UI themes, we have to change client code everywhere.

// SOL: Abstract Factory Pattern





// Abstract Products
interface Button {
    render(): void;
}

interface Checkbox {
    render(): void;
}

// Concrete Products for Windows
class WindowsButton implements Button {
    render() {
        console.log("Rendering a Windows Button");
    }
}

class WindowsCheckbox implements Checkbox {
    render() {
        console.log("Rendering a Windows Checkbox");
    }
}

// Concrete Products for MacOS
class MacOSButton implements Button {
    render() {
        console.log("Rendering a MacOS Button");
    }
}

class MacOSCheckbox implements Checkbox {
    render() {
        console.log("Rendering a MacOS Checkbox");
    }
}

// Abstract Factory
interface GUIFactory {
    createButton(): Button;
    createCheckbox(): Checkbox;
}

// Concrete Factory for Windows
class WindowsFactory implements GUIFactory {
    createButton(): Button {
        return new WindowsButton();
    }

    createCheckbox(): Checkbox {
        return new WindowsCheckbox();
    }
}

// Concrete Factory for MacOS
class MacOSFactory implements GUIFactory {
    createButton(): Button {
        return new MacOSButton();
    }

    createCheckbox(): Checkbox {
        return new MacOSCheckbox();
    }
}

// Client code
function renderUI(factory: GUIFactory) {
    const button = factory.createButton();
    const checkbox = factory.createCheckbox();

    button.render();
    checkbox.render();
}

// Usage
const windowsFactory = new WindowsFactory();
renderUI(windowsFactory);

const macFactory = new MacOSFactory();
renderUI(macFactory);

// Benefits of Abstract Factory Pattern:

// Provides an interface for creating families of related or dependent objects without specifying their concrete classes.

// Promotes consistency among products created by the same factory.

// Makes it easy to add new product families without changing existing client code.
