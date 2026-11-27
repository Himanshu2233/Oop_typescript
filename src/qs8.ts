// 8. Person
class Person {
    private age: number = 0

    public setAge(age: number): void {
        if (age >= 1 && age <= 100) this.age = age
    }

    public getAge(): number {
        return this.age
    }
}

const person = new Person()
person.setAge(25)
console.log(person.getAge())
