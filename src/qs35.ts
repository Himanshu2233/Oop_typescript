// 35. Vehicle interface
interface Vehicle {
    brand: string
    speed: number
    start(): void
}

class Car implements Vehicle {
    constructor(public brand: string, public speed: number) {}

    public start(): void {
        console.log(`${this.brand} started`)
    }
}

new Car("Toyota", 180).start()
