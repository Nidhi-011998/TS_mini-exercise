import { BasePage } from "./BasePage.js";
import type { Product } from "../models/TestData.js";

export class ProductPage extends BasePage {

    constructor() {
        super("Product Page");
    }

    displayProduct(product: Product): void {

        console.log(`Product: ${product.productName}`);
        console.log(`Price: ₹${product.price}`);
        console.log(`Quantity: ${product.quantity}`);
    }

    addToCart(product: Product): void {

        console.log(
            `${product.quantity} ${product.productName} added to cart`
        );
    }
}