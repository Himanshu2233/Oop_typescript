// 30. Abstract Appliance
abstract class Appliance {
    abstract operate(): void

    public turnOff(): void {
        console.log("Appliance turned off")
    }
}

class Fan extends Appliance {
    public operate(): void {
        console.log("Fan is running")
    }
}

class WashingMachine extends Appliance {
    public operate(): void {
        console.log("Washing machine is operating")
    }
}

const fan = new Fan()
fan.operate()
fan.turnOff()
