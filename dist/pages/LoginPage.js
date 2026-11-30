import { BasePage } from "./BasePage.js";
export class LoginPage extends BasePage {
    constructor() {
        super("Login Page");
    }
    login(data) {
        console.log(`Username: ${data.username}`);
        console.log("Password entered successfully");
        console.log("Login successful!");
    }
}
