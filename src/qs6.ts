// 6. PasswordManager
class PasswordManager {
    constructor(private password: string) {}

    public checkPassword(input: string): boolean {
        return input === this.password
    }
}

const passwordManager = new PasswordManager("secret123")
console.log(passwordManager.checkPassword("secret123"))
