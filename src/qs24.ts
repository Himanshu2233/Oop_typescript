// 24. Instrument types
class Instrument {
    public play(): void {}
}

class Guitar extends Instrument {
    public play(): void {
        console.log("Playing guitar")
    }
}

class Piano extends Instrument {
    public play(): void {
        console.log("Playing piano")
    }
}

class Drum extends Instrument {
    public play(): void {
        console.log("Playing drums")
    }
}

new Guitar().play()
new Piano().play()
new Drum().play()
