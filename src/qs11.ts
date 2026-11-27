// 11. Vehicle and Car
class Vehicle {
    constructor(public brand: string, public speed: number) {}
}

class Car extends Vehicle {
    constructor(brand: string, speed: number, public numberOfDoors: number) {
        super(brand, speed)
    }
}

const car = new Car("Toyota", 180, 4)
console.log(car.brand, car.speed, car.numberOfDoors)
