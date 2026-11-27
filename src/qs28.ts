// 28. Abstract Employee
abstract class Employee {
    abstract calculateSalary(): number
}

class FullTimeEmployee extends Employee {
    constructor(private salary: number) {
        super()
    }

    public calculateSalary(): number {
        return this.salary
    }
}

class PartTimeEmployee extends Employee {
    constructor(private hourlyRate: number, private hours: number) {
        super()
    }

    public calculateSalary(): number {
        return this.hourlyRate * this.hours
    }
}

console.log(new FullTimeEmployee(5000).calculateSalary())
console.log(new PartTimeEmployee(20, 80).calculateSalary())
