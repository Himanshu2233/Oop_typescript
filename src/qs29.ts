// 29. Abstract Payment
abstract class Payment {
    abstract processPayment(amount: number): void
}

class CashPayment extends Payment {
    public processPayment(amount: number): void {
        console.log(`Cash payment: ${amount}`)
    }
}

class CardPayment extends Payment {
    public processPayment(amount: number): void {
        console.log(`Card payment: ${amount}`)
    }
}

new CashPayment().processPayment(100)
new CardPayment().processPayment(100)
