//2. Create a class BankAccount with a private property balance. Add methods deposit(amount) and withdraw(amount) to update the balance. Display the final balance.
class BankAccount {
    private balance: number

    constructor(initialBalance: number) {
        this.balance = initialBalance
    }

    public deposit(amount: number): void {
        this.balance += amount
    }

    public withdraw(amount: number): void {
        if (amount <= this.balance) {
            this.balance -= amount
        } else {
            console.log("Insufficient funds")
        }
    }

    public getBalance(): number {
        return this.balance
    }
}

// Example usage:
const account = new BankAccount(1000)
account.deposit(500)
account.withdraw(200)
console.log(`Final balance: ${account.getBalance()}`) // Output: Final balance: 1300