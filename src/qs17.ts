// 17. Method override: Animal
class Animal {
    public makeSound(): void {
        console.log("Some sound")
    }
}

class Dog extends Animal {
    public makeSound(): void {
        console.log("Woof!")
    }
}

class Cat extends Animal {
    public makeSound(): void {
        console.log("Meow!")
    }
}

new Dog().makeSound()
new Cat().makeSound()
