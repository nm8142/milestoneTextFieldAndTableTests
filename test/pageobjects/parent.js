import { $, browser } from '@wdio/globals';
export default class Parent {
    // GETTERS
    get accountsDropdown () {
        return $('button[data-testid="menu-account-popover-button"]');
    }
    get activeAccount () {
        return $('div:nth-child(3)[class="___smo5pu0 f17msyar f22iagw f1vx9l62 fdclmfp f18wj7mp faxpca8 fqau7xy f1xlgggw fniynbn fuqy72e f157guqj f1jhi6b8 fi64zpg fna4vx6 f1ewtqcl f1immsc2 f6dzj5z f10pi13n fv3jxil fc6xw00 f4zdiaq f79h6ue f1jzaux2 f1ane2sp f1lo8v4a f12hi4yf fm9niy"]');
    }
    get darkModeButton () {
        return $('button[data-testid="menu-theme-button"]');
    }
    get switchAccount () {
        return $('div[class="___1qijer3 f1sky5j9 f22iagw f1vx9l62 fdclmfp f18wj7mp faxpca8 fqau7xy f1xlgggw fniynbn fuqy72e f157guqj f1jhi6b8 fi64zpg fna4vx6 f1ewtqcl f1immsc2 f6dzj5z f10pi13n fv3jxil fc6xw00 f4zdiaq f79h6ue fcmwbc f1cy0w1j f5zp4f f1oy3dpc"] > div:first-child');
    }
    get templatesTab () {
        return $('button[data-testid="vert-nav-templates"]');
    }
    // FUNCTIONS
    open (path) {
        return browser.url(`https://app.thecasework.com/${path}`)
    }
    switchToOtherAccount () {
        this.accountsDropdown.click();
        this.switchAccount.click();
    }
}