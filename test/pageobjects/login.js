import Parent from './parent.js';

class Login extends Parent {
    get usernameTextbox () {
        return $(super.testIDSelector('input','login-username'));
    }
    get passwordTextbox () {
        return $(super.testIDSelector('input','login-password'));
    }
    get loginButton () {
        return $(super.testIDSelector('button','login-submit'));
    }
    async getTemplateButton () {
        let attempts = 0;
        await browser.waitUntil(
            async () => {
                if (await super.templatesTab.isExisting()) {
                        await super.openTemplatesTab();
                        return true;
                    }
                if (await super.mainMenu.isExisting()) {
                        await super.openTemplatesMenuBtn();
                        return true;
                    }
                if (await super.closedExpandNav.isExisting()) {
                        await super.openTemplatesExpandNav();
                        return true;
                    }

            attempts++;
            if (attempts % 3 === 0) {
                await browser.refresh();
            }
            return false;
            },
            {
                timeout: 30000,
                interval: 2000
            }
        );    
    }         
    async login (username, password) {
        await super.theCaseWork;
        await this.usernameTextbox.setValue(username, { mask: true});
        await this.passwordTextbox.setValue(password, { mask: true });
        await this.loginButton.click();
        await super.templatesTab.waitUntil
        await this.getTemplateButton();
    }
}

export default new Login();