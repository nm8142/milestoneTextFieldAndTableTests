import { $, browser } from '@wdio/globals';

export default class Parent {
    // GETTERS
    get templatesTab () {
        return $('button[data-testid="vert-nav-templates"]');
    }
    get templatesMenuBtn () {
        return $('div[data-testid="menu-item-templates"]');
    }
    get mainMenu () {
        return $('button[data-testid="menu-toggle-button"]');
    }
    get expandNav () {
        return $('button[data-testid="vert-nav-collapse-button"]');
    }
    get closedExpandNav () {
        return $('button[data-testid="vert-nav-collapse-button"][aria-expanded="false"]');
    }
    get theCaseWork () {
        return browser.url('https://app.thecasework.com/')
    }
    // METHODS
    async openTemplatesTab () {
        await this.templatesTab.click();
    }
    async openTemplatesMenuBtn () {
        await this.mainMenu.click();
        await this.templatesMenuBtn.click();
    }
    async openTemplatesExpandNav () {
        await this.expandNav.click();
        await this.templatesTab.click();
    }
}