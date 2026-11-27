// 14. Device, Laptop, and Mobile
class Device {
    public turnOn(): void {
        console.log("Device is on")
    }
}

class Laptop extends Device {}
class Mobile extends Device {}

new Laptop().turnOn()
new Mobile().turnOn()
