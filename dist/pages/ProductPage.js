import { BasePage } from "./BasePage.js";
export class ProductPage extends BasePage {
    constructor() {
        super("Product Page");
    }
    displayProduct(product) {
        console.log(`Product: ${product.productName}`);
        console.log(`Price: ₹${product.price}`);
        console.log(`Quantity: ${product.quantity}`);
    }
    addToCart(product) {
        console.log(`${product.quantity} ${product.productName} added to cart`);
    }
}
