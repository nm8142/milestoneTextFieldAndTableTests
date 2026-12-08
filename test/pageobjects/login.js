import Parent from './parent.js';

class Login extends Parent {
    async login (username, password) {
        await super.testIDSelector('input','login-username').setValue(username, { mask: true});
        await super.testIDSelector('input','login-password').setValue(password, { mask: true });
        await super.testIDSelector('button','login-submit').click();
    }
    async templatesTabCheck () {
        while (!(super.testIDSelector('button','vert-nav-templates').isExisting())) {
                    await super.theCaseWork.refresh(); // Consider waitUntil
                    if (await super.testIDSelector('button','vert-nav-templates').isExisting()) {
                        await super.openTemplatesTab();
                        break;
                    }
                    if (await super.testIDSelector('button','menu-toggle-button').isExisting()) {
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