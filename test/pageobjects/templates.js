import Parent from './parent.js';
import { Key } from 'webdriverio'

class Templates extends Parent {
    // GETTERS
        // TEMPLATES PAGE
        get newTemplate () {
            return $('button[data-testid="case-templates-new-template-button"]');
            }
        get addMilestone () {
            return $('button[data-testid="link-button-Add Milestone"]');
            }
        get createdMilestone () {
            return $('div[role="rowgroup"].fui-DataGridBody.fui-TableBody.___1iumf1s.ftgm304.f5zp4f.f1p9o1ba.fly5x3f.f1dswu5g.fdclmfp.f18wj7mp.faxpca8.fqau7xy.f1xlgggw.fniynbn.fuqy72e.f157guqj > div'); // Missing selector
        }
        // CREATE/EDIT MILESTONE
            get milestoneName () {
                return $('input[data-testid="milestone-template-name-input"]');
            }
            get milestoneNameInvalid () {
                return $('input[data-testid="milestone-template-name-input"][aria-invalid="true"]');
            }
            get milestoneNameErrorMessage () {
                return $('div.fui-Field__validationMessage.r5c4z9l.___1bt1r9m.f1hcrxcs.frawy03');
            }
            get milestoneDescription () {
                return $('textarea[data-testid="milestone-template-description-input"]');
            }
            get milestoneDescErrorMessage () {
                return false; // Because it doesn't exist yet.
            }
            get milestoneDescInvalid () {
                return false; // Doesn't exist yet.
            }
            get milestoneDescCharCount () {
                return $('//div[contains(text(), "/ 800")]');
            }
            get milestoneDueDaysFromCreated () {
                return $('input[data-testid="milestone-template-due-days-input"]');
            }
            get milestoneDeliverables () {
                return $('textarea[data-testid="milestone-template-deliverables-input"]');
            }
            get milestoneDelCharCount () {
                return $('//div[contains(text(), "/ 1000")]');
            }
            get milestoneSubmit () {
                return $('button[data-testid="milestone-template-submit-button"]');
            }
            get milestoneCancel () {
                return $('button[data-testid="milestone-template-cancel-button"]');
            }
        // ADD EVENT
            get addEvent () {
                return $('button[data-testid="link-button-Add Event"]');
            }
            get eventName () {
                return $('input[name="eventName"]');
            }
            get eventNameErrorMessage () {
                return $('//div[text()="Event Name is a required field"]');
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
            get eventDescCharCount () {
                return $('div#field-rnq__hint');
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
            get moreEdit () {
                return $('div[data-testid=""]')
            }
    // METHODS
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
        async unfocus () {
            await browser.keys([Key.Tab]);
        }
        async enterValue (selector, yourValue) {
            await selector.click();
            await selector.setValue(yourValue);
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
            await this.milestoneName.setValue(milestoneTitle);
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
            await this.milestoneName.click();
            await this.milestoneName.setValue(milestoneTitle);
            await this.milestoneDueDaysFromCreated.click();
            await this.milestoneDueDaysFromCreated.setValue(validDueDays);
            await this.milestoneSubmit.click();
        }
        async validEventNameCheck (eventTitle) {
            await this.eventName.click();
            await this.eventName.setValue(eventTitle);
            await this.eventSaveTemplate.click();
        }
        async validEventDaysfromCheck (eventTitle, eventDueDays) {
            await this.eventDaysFromCreated.click();
            await this.eventName.setValue(eventTitle);
            await this.eventDaysFromCreated.setValue(eventDueDays);
            await this.eventSaveTemplate.click();
        }
        async validEventDescCheck (eventTitle, eventDesc) {
            await this.eventName.click();
            await this.eventName.setValue(eventTitle);
            await this.eventDescription.click();
            await this.eventDescription.setValue(eventDesc);
            await this.eventSaveTemplate.click();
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
        generateRandomString (charLength) {
            chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            return Array.from({ length: charLength }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
        }
        generateRandomNumberString (charLength) {
            chars = '0123456789';
            return Array.from({ length: charLength }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
        }
        generateRandomAlphaString (charLength) {
            chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
            return Array.from({ length: charLength }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
        }
        testIDSelector (tag, testID) {
            return $(`${tag}[data-testid="${testID}"]`);
        }
        async deleteFromMore () {
            await this.tableRowMore.click();
            await this.testIDSelector('div','custom-data-table-context-menu-item-Remove').click();
        }
        // PROPERTIES
        abortEventName;
        abortNewTaskName;
        abortNewMilestoneName;
        fiftyOneChars = 'Lorem ipsum neque officia aliqua dolorem nesciuntia';
        fiftyChars = 'Lorem ipsum neque officia aliqua dolorem nesciunti';
}

export default new Templates();