// 10. Person and Student
class Person {
    constructor(public name: string, public age: number) {}
}

class Student extends Person {
    constructor(name: string, age: number, public studentId: string) {
        super(name, age)
    }
}

const student = new Student("Alice", 20, "S101")
console.log(student.name, student.age, student.studentId)
