//3. Create a class Employee with private properties name and salary. Create public methods to set and get the employee's salary.
class Employee {
    private name: string
    private salary: number

    constructor(name: string, salary: number) {
        this.name = name
        this.salary = salary
    }

    public getSalary(): number {
        return this.salary
    }

    public setSalary(salary: number): void {
        this.salary = salary
    }
}

// Example usage:
const employee1 = new Employee("John", 50000)
console.log(`Initial Salary: ${employee1.getSalary()}`) // Output: Initial Salary: 50000
employee1.setSalary(60000)
console.log(`Updated Salary: ${employee1.getSalary()}`) // Output: Updated Salary: 60000