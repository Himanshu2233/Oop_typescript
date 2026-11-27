// 12. Employee and Manager
class Employee {
    constructor(public name: string, public salary: number) {}
}

class Manager extends Employee {
    constructor(name: string, salary: number, public department: string) {
        super(name, salary)
    }
}

const manager = new Manager("John", 80000, "IT")
console.log(manager.name, manager.salary, manager.department)
