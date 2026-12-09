import Parent from './parent.js';
import { Key } from 'webdriverio'

class Templates extends Parent {
// CREATE/EDIT MILESTONE
    milestoneName = super.testIDSelector('input','milestone-template-name-input');
    milestoneDescription = super.testIDSelector('textarea','milestone-template-description-input');
    milestoneDueDaysFromCreated = super.testIDSelector('input','milestone-template-due-days-input');
    milestoneDeliverables = super.testIDSelector('textarea','milestone-template-deliverables-input');
    milestoneSubmit = super.testIDSelector('button','milestone-template-submit-button');
    milestoneCancel = super.testIDSelector('button','milestone-template-cancel-button');
    // ADD EVENT
        addEvent = super.testIDSelector('button','link-button-Add Event');
        
            get eventName () {
                return $('input[name="eventName"]');
            }
            get eventDaysFromCreated () {
                return $('input[name="daysFromRetained"]');
            }
            get eventIsDueDateCheckbox () {
                return $('input#checkbox-rnp');
            }
            get eventDescription () {
                return $('textarea#field-rnq__control');
            }
            get eventSaveTemplate () {
                return $('button[data-testid="event-template-dialog-save"]');
            }
            get eventCancel () {
                return $('button[data-testid="event-template-dialog-cancel"]');
            }
        // ADD/EDIT TASK IN MILESTONE
            get addTask () {
                return $('button[data-testid="link-button-Add Task"]');
            }
            get billableCheckbox () {
                return $('button[data-testid="task-template-dialog-billable-button"]');
            }
            get taskTitle () {
                return $('input[data-testid="task-template-dialog-title"]');
            }
            get taskDescription () {
                return $('textarea[data-testid="task-template-dialog-textarea"]');
            }
            get taskCancel () {
                return $('button[data-testid="task-template-dialog-cancel-button"]');
            }
        // TABLES
            get tableRowMore () {
                return $('button[aria-label="More items');
            }
    // METHODS
        async openAddMilestone () {
        await super.testIDSelector('button','case-templates-new-template-button').click();
        await super.testIDSelector('button','link-button-Add Milestone').click();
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
        async submitMilestone () {
            await this.milestoneSubmit.click();
        }
        async abortNewEvent (eventName) {
            await this.addEvent.click();
            await this.eventName.setValue(eventName);
            this.abortNewEventName = eventName;
            await this.eventCancel.click();
        }
        async abortNewTask (taskName, taskDesc) {
            await this.addTask.click();
            await this.taskTitle.setValue(taskName);
            this.abortNewTaskName = taskName;
            await this.taskDescription.setValue(taskDesc);
            await this.taskCancel.click();
        }
        async abortNewMilestone (milestoneTitle) {
            await super.testIDSelector('input','milestone-template-name-input').setValue(milestoneTitle);
            this.abortNewMilestoneName = milestoneTitle;
            await this.milestoneCancel.click();
        }
        tableCheck (rowText) {
            return $(`//span[text()="${rowText}"]`);
        }
       counterCheck (selector, string, charMax) {
            selector.click();
            selector.setValue(string);
            return $(`//div[contains(text(), "${string.length} / ${charMax}")]`)
        }
        redBorderCheck (selector) {
            return $(`${selector}[aria-invalid="true"]`);
        }
        errorMessageCheck (errorMessage) {
            return $(`//div[text()="${errorMessage}"]`);
        }
        placeholderCheck (selector, placeholder) {
            return $(`${selector}[placeholder="${placeholder}"]`);
        }
        async validMilestoneDueDaysCheck (milestoneTitle, validDueDays) {
            await super.testIDSelector('input','milestone-template-name-input').click();
            await super.testIDSelector('input','milestone-template-name-input').setValue(milestoneTitle);
            await this.milestoneDueDaysFromCreated.click();
            await this.milestoneDueDaysFromCreated.setValue(validDueDays);
            await this.milestoneSubmit.click();
        }
        async addOrEditEvent (isAdd, eventTitle, eventDesc, eventDaysFrom, isDueDate) {
            textboxSelectors = [this.eventName, this.eventDescription, this.eventDaysFromCreated];
            textboxParams = [eventTitle, eventDesc, eventDaysFrom];
            if (isAdd === true) {
                await this.addEvent.click();
            }
            if (isDueDate === true) {
                await this.eventIsDueDateCheckbox.click()
            }
            for (i = 0; i < textboxParams.length; i++) {
                await textboxSelectors[i].click()
                await textboxSelectors[i].setValue(textboxParams[i]);
            }
            await this.eventSaveTemplate.click();
        }
        async editFromMore () {
            await this.tableRowMore.click();
            await this.testIDSelector('div','custom-data-table-context-menu-item-Edit').click();
        }
        generateRandomString (charLength, yourCharType) {
            const charType = {
                alphanum: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
                alpha: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
                num:'0123456789',
                special: '!@#$%^&*()-=_+[]{};,.<>/?'
            }
            return Array.from({ length: charLength }, () => charType[yourCharType].charAt(Math.floor(Math.random() * charType[yourCharType].length))).join('');
        }
        async deleteFromMore () {
            await this.tableRowMore.click();
            await this.testIDSelector('div','custom-data-table-context-menu-item-Remove').click();
        }
        // PROPERTIES
        abortEventName;
        abortNewTaskName;
        abortNewMilestoneName;
}

export default new Templates();