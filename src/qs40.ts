// 40. Device interface
interface Device {
    brand: string
    model: string
    turnOn(): void
}

class Laptop implements Device {
    constructor(public brand: string, public model: string) {}

    public turnOn(): void {
        console.log(`${this.brand} laptop is on`)
    }
}

class Mobile implements Device {
    constructor(public brand: string, public model: string) {}

    public turnOn(): void {
        console.log(`${this.brand} mobile is on`)
    }
}

new Laptop("Dell", "XPS").turnOn()
new Mobile("Samsung", "Galaxy").turnOn()
