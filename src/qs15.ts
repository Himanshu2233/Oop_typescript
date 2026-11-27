// 15. Account, SavingsAccount, and CurrentAccount
class Account {
    constructor(public accountHolder: string) {}
}

class SavingsAccount extends Account {
    constructor(accountHolder: string, public interestRate: number) {
        super(accountHolder)
    }
}

class CurrentAccount extends Account {
    constructor(accountHolder: string, public overdraftLimit: number) {
        super(accountHolder)
    }
}

console.log(new SavingsAccount("Alice", 4).accountHolder)
console.log(new CurrentAccount("Bob", 1000).accountHolder)
