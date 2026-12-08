import { $, browser } from '@wdio/globals';

export default class Parent {
    // GETTERS
    get closedExpandNav () {
        return $('button[data-testid="vert-nav-collapse-button"][aria-expanded="false"]');
    }
    get theCaseWork () {
        return browser.url('https://app.thecasework.com/')
    }
    // METHODS
    async openTemplatesTab () {
        await this.testIDSelector('button','vert-nav-templates').click();
    }
    async openTemplatesMenuBtn () {
        await this.testIDSelector('button','menu-toggle-button').click();
        await this.testIDSelector('div','menu-item-templates').click();
    }
    async openTemplatesExpandNav () {
        await this.closedExpandNav.click();
        await this.openTemplatesTab();
    }
    testIDSelector (tag, testID) {
            return $(`${tag}[data-testid="${testID}"]`);
        }
}