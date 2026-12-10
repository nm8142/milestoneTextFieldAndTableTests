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
    async login (username, password) {
        await super.theCaseWork;
        await usernameTextbox.setValue(username, { mask: true});
        await passwordTextbox.setValue(password, { mask: true });
        await loginButton.click();
        while (!(super.templatesTab.isExisting())) {
                    await super.theCaseWork.refresh();
                    if (await super.templatesTab.isExisting()) {
                        await super.openTemplatesTab();
                        break;
                    }
                    if (await super.mainMenu.isExisting()) {
                        await super.openTemplatesMenuBtn();
                        break;
                    }
                    if (await super.closedExpandNav.isExisting()) {
                        await super.openTemplatesExpandNav();
                        break;
                    }
        }
    }
}

export default new Login();