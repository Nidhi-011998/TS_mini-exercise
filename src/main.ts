import { LoginPage } from "./pages/LoginPage.js";
import { ProductPage } from "./pages/ProductPage.js";
import { loginData, productData } from "./models/TestData.js";

// Create Login Page object
const loginPage = new LoginPage();

loginPage.openPage();
loginPage.login(loginData);
loginPage.closePage();

console.log("--------------------");
// Create Product Page object
const productPage = new ProductPage();
productPage.openPage();
productPage.displayProduct(productData);
productPage.addToCart(productData);
productPage.closePage();