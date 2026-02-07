# Creational Design Patterns - Quick Reference

## 1. Singleton
- **Purpose:** Ensure only **one instance** exists and is reused.
- **Use case:** Database connections, logging, configuration objects.

## 2. Factory Method
- **Purpose:** **Centralize object creation**; decide which class to instantiate.
- **Use case:** When you need to create objects of **different types** without exposing the constructor logic.

## 3. Abstract Factory
- **Purpose:** **Centralize creation of families of related objects** without specifying concrete classes.
- **Use case:** GUI toolkits producing **Windows-style** or **Mac-style** widgets.

## 4. Builder
- **Purpose:** **Step-by-step construction** of complex objects with many optional parameters.
- **Use case:** Objects with **many optional fields**, improves readability and maintainability.
- **Analogy:** Building a pizza — choose size, crust, toppings step by step.

## 5. Prototype
- **Purpose:** **Clone existing objects** instead of creating from scratch.
- **Use case:** When creating new objects is **expensive** or you need **many similar objects efficiently**.
- **Analogy:** Factory has a prototype car and makes copies with slight variations.

---

### Quick One-Liner Summary

- **Singleton →** single instance  
- **Factory →** centralize object creation  
- **Abstract Factory →** centralize creation of families of objects  
- **Builder →** construct complex objects with many optional params  
- **Prototype →** clone objects efficiently
