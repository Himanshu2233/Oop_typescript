// 25. Abstract Shape
abstract class Shape {
    abstract calculateArea(): number
}

class Circle extends Shape {
    constructor(private radius: number) {
        super()
    }

    public calculateArea(): number {
        return Math.PI * this.radius ** 2
    }
}

console.log(new Circle(5).calculateArea())
