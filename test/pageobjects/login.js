import Parent from './parent.js';

class Login extends Parent {
    async login (username, password) {
        await super.theCaseWork;
        await super.testIDSelector('input','login-username').setValue(username, { mask: true});
        await super.testIDSelector('input','login-password').setValue(password, { mask: true });
        await super.testIDSelector('button','login-submit').click();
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