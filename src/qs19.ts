// 19. Vehicle movement override
class Vehicle {
    public move(): void {}
}

class Car extends Vehicle {
    public move(): void {
        console.log("The car is driving")
    }
}

class Bike extends Vehicle {
    public move(): void {
        console.log("The bike is riding")
    }
}

class Airplane extends Vehicle {
    public move(): void {
        console.log("The airplane is flying")
    }
}

new Car().move()
new Bike().move()
new Airplane().move()
