// 7. Product
class Product {
    private stock: number = 0

    public addStock(quantity: number): void {
        if (quantity > 0) this.stock += quantity
    }

    public sellProduct(quantity: number): void {
        if (quantity > 0 && quantity <= this.stock) {
            this.stock -= quantity
        } else {
            console.log("Cannot sell that quantity")
        }
    }

    public getStock(): number {
        return this.stock
    }
}

const product = new Product()
product.addStock(20)
product.sellProduct(5)
console.log(product.getStock())
