// 39. User interface
interface User {
    username: string
    email: string
    displayDetails(): void
}

class Admin implements User {
    constructor(
        public username: string,
        public email: string,
        public role: string
    ) {}

    public displayDetails(): void {
        console.log(`${this.username}, ${this.email}, ${this.role}`)
    }
}

new Admin("admin1", "admin@example.com", "Super Admin").displayDetails()
