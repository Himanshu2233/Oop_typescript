// 34. Employee implements EmployeeDetails
interface EmployeeDetails {
    id: number
    name: string
    salary: number
}

class Employee implements EmployeeDetails {
    constructor(public id: number, public name: string, public salary: number) {}
}

console.log(new Employee(101, "John", 50000))
