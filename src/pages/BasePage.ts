export class BasePage {

    protected pageName: string;

    constructor(pageName: string) {
        this.pageName = pageName;
    }

    openPage(): void {
        console.log(`${this.pageName} opened successfully`);
    }

    closePage(): void {
        console.log(`${this.pageName} closed successfully`);
    }
}