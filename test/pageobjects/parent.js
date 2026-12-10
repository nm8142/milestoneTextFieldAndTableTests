import { $, browser } from '@wdio/globals';

export default class Parent {
    get closedExpandNav () {
        return $(`${this.testIDSelector('button','vert-nav-collapse-button')}[aria-expanded="false"]`);
    }
    get theCaseWork () {
        return browser.url('https://app.thecasework.com/')
    }
    get templatesTab () {
        return $(this.testIDSelector('button','vert-nav-templates'));
    }
    get mainMenu () {
        return $(this.testIDSelector('button','menu-toggle-button'));
    }
    get templatesFromMenu () {
        return $(testIDSelector('div','menu-item-templates'));
    }
    async openTemplatesTab () {
        await this.templatesTab.click();
    }
    async openTemplatesMenuBtn () {
        await this.mainMenu.click();
        await this.templatesFromMenu.click();
    }
    async openTemplatesExpandNav () {
        await this.closedExpandNav.click();
        await this.openTemplatesTab();
    }
    testIDSelector (tag, testID) {
            return `${tag}[data-testid="${testID}"]`;
        }
}