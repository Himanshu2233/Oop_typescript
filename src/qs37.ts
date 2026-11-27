// 37. Payment interface
interface Payment {
    pay(amount: number): void
}

class CashPayment implements Payment {
    public pay(amount: number): void {
        console.log(`Paid ${amount} by cash`)
    }
}

class CardPayment implements Payment {
    public pay(amount: number): void {
        console.log(`Paid ${amount} by card`)
    }
}

new CashPayment().pay(100)
new CardPayment().pay(100)
