import Parent from './parent.js';
import { Key } from 'webdriverio'

class Templates extends Parent {
    get newTemplate () {
        return $(super.testIDSelector('button','case-templates-new-template-button'));
    }
    get addMilestone () {
        return $(super.testIDSelector('button','link-button-Add Milestone'));
    }
    get milestoneName () { 
        return $(super.testIDSelector('input','milestone-template-name-input')); 
    }
    get milestoneDescription () {
        return $(super.testIDSelector('textarea','milestone-template-description-input'));
    }
    get milestoneDueDaysFromCreated () {
        return $(super.testIDSelector('input','milestone-template-due-days-input'));
    }
    get milestoneDeliverables () {
        return $(super.testIDSelector('textarea','milestone-template-deliverables-input'));
    }
    get milestoneSubmit () {
        return $(super.testIDSelector('button','milestone-template-submit-button'));
    }
    get milestoneCancel () {
        return $(super.testIDSelector('button','milestone-template-cancel-button'));
    }
        get addEvent () {
            return $(super.testIDSelector('button','link-button-Add Event'));
        }
        get eventName () {
            return $(this.placeholderSelector('input','Enter the event name'));
        }
        get eventDaysFromCreated () {
            return $(this.placeholderSelector('input','0'));
        }
        get eventIsDueDateCheckbox () {
            return $('label=Is Due Date?');
        }
        get eventDescription () {
            return $(this.placeholderSelector('textarea','Enter event description'));
        }
        get eventSaveTemplate () {
            return $(super.testIDSelector('button','event-template-dialog-save'));
        }
        get eventCancel () {
            return $(super.testIDSelector('button','event-template-dialog-cancel'));
        }
        get addTask () {
            return $(super.testIDSelector('button','link-button-Add Task'));
        }
        get billableCheckbox () {
            return $(super.testIDSelector('button','task-template-dialog-billable-button'));
        }
        get taskTitle () {
            return $(super.testIDSelector('input','task-template-dialog-title'));
        }
        get taskDescription () {
            return $(super.testIDSelector('textarea','task-template-dialog-textarea'));
        }
        get taskSave () {
            return $(super.testIDSelector('button','task-template-dialog-save-button'))
        }
        get taskCancel () {
            return $(super.testIDSelector('button','task-template-dialog-cancel-button'));
        }
        get tableRowMore () {
            return $('button[aria-label="More items');
        }
        get tableRowEdit () {
            return $(super.testIDSelector('div','custom-data-table-context-menu-item-Edit'));
        }
        get tableRowDelete () {
            return $(super.testIDSelector('div','custom-data-table-context-menu-item-Remove'));
        }
    async openAddMilestone () {
    await this.newTemplate.click();
    await this.addMilestone.click();
    }
    async clearField (selector) {
        const modifier = process.platform === 'darwin' ? Key.Command : Key.Control;
        await selector.click();
        await browser.keys([modifier, 'a']);
        await browser.keys([Key.Backspace]);
        await browser.keys([Key.Tab]);
    }
    async clearMilestoneName () {
        await this.milestoneName.click();
        await this.clearField();
    }
    async unfocus () {
        await browser.keys([Key.Tab]);
    }
    async unfocusTaskTitle () {
        await this.taskTitle.click();
        await this.unfocus();
    }
    async submitMilestone () {
        await this.milestoneSubmit.click();
    }
    async abortNewEvent (eventName) {
        await this.addEvent.click();
        await this.eventName.setValue(eventName);
        await this.eventCancel.click();
    }
    async abortNewTask (taskName, taskDesc) {
        await this.addTask.click();
        await this.taskTitle.setValue(taskName);
        await this.taskDescription.setValue(taskDesc);
        await this.taskCancel.click();
    }
    async abortNewMilestone (milestoneTitle) {
        await this.milestoneName.setValue(milestoneTitle);
        await this.milestoneCancel.click();
    }
    getRowText (rowText) {
        return $(`//span[text()="${rowText}"]`);
    }
    getCharacterCount (selector, string, charMax) {
        selector.click();
        selector.setValue(string);
        return $(`//div[contains(text(), "${string.length} / ${charMax}")]`)
    }
    getRedBorder (selector) {
        return $(`${selector}[aria-invalid="true"]`);
    }
    getErrorMessage (errorMessage) {
        return $(`//div[text()="${errorMessage}"]`);
    }
    placeholderSelector (tag, value) {
        return `${tag}[placeholder="${value}"]`;
    }
    async createMilestone (name, description, dueDaysFromCreated, deliverables) {
        selectors = [this.milestoneName, this.milestoneDescription, this.milestoneDueDaysFromCreated, this.milestoneDeliverables];
        params = [name, description, dueDaysFromCreated, deliverables];
        for (i = 0; i < fields.length; i++) {
            await selectors[i].click();
            await selectors[i].setValue(params[i]);
        }
        await this.milestoneSubmit.click();
    }
    async createEvent (name, description, dueDaysFromCreated, isDueDate) {
        textboxSelectors = [this.eventName, this.eventDescription, this.eventDaysFromCreated];
        textboxParams = [name, description, dueDaysFromCreated];
        if (isDueDate === true) {
            await this.eventIsDueDateCheckbox.click()
        }
        for (i = 0; i < textboxParams.length; i++) {
            await textboxSelectors[i].click()
            await textboxSelectors[i].setValue(textboxParams[i]);
        }
        await this.eventSaveTemplate.click();
    }
    async createTask (title, description, billable) {
        textboxSelectors = [this.taskTitle, this.taskDescription];
        textboxParams = title, description;
        if (billable === false) {
            await this.billableCheckbox.click();
        }
        for (i = 0; i < textboxParams.length; i++) {
            await textboxSelectors[i].click()
            await textboxSelectors[i].setValue(textboxParams[i]);
        } 
        await this.taskSave.click();
    }
    async editFromMore () {
        await this.tableRowMore.click();
        await this.tableRowEdit.click();
    }
    async deleteFromMore () {
        await this.tableRowMore.click();
        await this.tableRowDelete.click();
    }
    async getTemplateButton () {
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
    generateRandomString (charLength, yourCharType) {
        const charType = {
            alphanum: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
            alpha: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
            num:'0123456789',
            special: '!@#$%^&*()-=_+[]{};,.<>/?',
            any: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-=_+[]{};,.<>/?'
        }
        return Array.from({ length: charLength }, () => charType[yourCharType].charAt(Math.floor(Math.random() * charType[yourCharType].length))).join('');
    }
}
export default new Templates();