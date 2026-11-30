export interface LoginData {
    username: string;
    password: string;
}

export interface Product {
    productName: string;
    price: number;
    quantity: number;
}

export const loginData: LoginData = {
    username: "nidhi123",
    password: "test123"
};

export const productData: Product = {
    productName: "Wireless Mouse",
    price: 799,
    quantity: 2
};