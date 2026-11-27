//4. Create a class Mobile with a private property price. Create a method setPrice() to update the price and getPrice() to return the price.
class Mobile {
    private price: number

    constructor(price: number) {
        this.price = price
    }

    public setPrice(newPrice: number): void {
        this.price = newPrice
    }

    public getPrice(): number {
        return this.price
    }
}
