// 23. Printer types
class Printer {
    public print(): void {
        console.log("Printing")
    }
}

class ColorPrinter extends Printer {
    public print(): void {
        console.log("Printing in color")
    }
}

class BlackAndWhitePrinter extends Printer {
    public print(): void {
        console.log("Printing in black and white")
    }
}

new ColorPrinter().print()
new BlackAndWhitePrinter().print()
