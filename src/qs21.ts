// 21. Payment methods
class Payment {
    public pay(): void {}
}

class CashPayment extends Payment {
    public pay(): void {
        console.log("Paid with cash")
    }
}

class CardPayment extends Payment {
    public pay(): void {
        console.log("Paid with card")
    }
}

class OnlinePayment extends Payment {
    public pay(): void {
        console.log("Paid online")
    }
}

new CashPayment().pay()
new CardPayment().pay()
new OnlinePayment().pay()
