import { $ } from '@wdio/globals';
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
        await this.usernameTextbox.click();
        await usernameTextbox.setValue(username, { mask: true});
        await this.passwordTextbox.click();
        await passwordTextbox.setValue(password, { mask: true });
        await loginButton.click();
    }
}

export default new Login();