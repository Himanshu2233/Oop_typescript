// 26. Abstract Animal
abstract class Animal {
    abstract makeSound(): void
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
