// 20. Employee salary calculation
class Employee {
    public calculateSalary(): number {
        return 0
    }
}

class FullTimeEmployee extends Employee {
    constructor(private monthlySalary: number) {
        super()
    }

    public calculateSalary(): number {
        return this.monthlySalary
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
