// 1. Create a class Student with private properties name and age. Use a constructor to initialize them and a public method displayDetails() to display the student information.



class Student {
    private name: string
    private age: number

    constructor(name: string, age: number) {
        this.name = name
        this.age = age
    }

    public displayDetails(): void {
        console.log(`Name: ${this.name}, Age: ${this.age}`)
    }
}


// Example usage:
const student1 = new Student("Alice", 20)
student1.displayDetails() // Output: Name: Alice, Age: 20