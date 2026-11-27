// 16. Food and Pizza
class Food {
    constructor(public name: string, public price: number) {}
}

class Pizza extends Food {
    constructor(name: string, price: number, public size: string) {
        super(name, price)
    }
}

const pizza = new Pizza("Margherita", 12, "Large")
console.log(pizza.name, pizza.price, pizza.size)
