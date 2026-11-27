// 31. Abstract Account
abstract class Account {
    abstract calculateInterest(): number
}

class SavingsAccount extends Account {
    constructor(private balance: number, private rate: number) {
        super()
    }

    public calculateInterest(): number {
        return this.balance * this.rate / 100
    }
}

class FixedDepositAccount extends Account {
    constructor(private amount: number, private rate: number, private years: number) {
        super()
    }

    public calculateInterest(): number {
        return this.amount * this.rate * this.years / 100
    }
}

console.log(new SavingsAccount(10000, 4).calculateInterest())
console.log(new FixedDepositAccount(10000, 5, 2).calculateInterest())
