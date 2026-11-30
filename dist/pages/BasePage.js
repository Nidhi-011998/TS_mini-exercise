export class BasePage {
    pageName;
    constructor(pageName) {
        this.pageName = pageName;
    }
    openPage() {
        console.log(`${this.pageName} opened successfully`);
    }
    closePage() {
        console.log(`${this.pageName} closed successfully`);
    }
}
