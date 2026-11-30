import { BasePage } from "./BasePage.js";
import type { LoginData } from "../models/TestData.js";

export class LoginPage extends BasePage {

    constructor() {
        super("Login Page");
    }

    login(data: LoginData): void {

        console.log(`Username: ${data.username}`);
        console.log("Password entered successfully");

        console.log("Login successful!");
    }
}