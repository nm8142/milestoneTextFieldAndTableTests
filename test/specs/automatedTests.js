import { expect } from '@wdio/globals';
import Credentials from '../pageobjects/credentials.js';
import Login from '../pageobjects/login.js';
import Templates from '../pageobjects/templates.js';

describe('Cancel Unsaved Changes in Milestone/Sub-Modals', () => {
    it('cancels Add Event', async () => {
        await Login.theCaseWork;
        await Login.login(Credentials.testUsername, Credentials.testPassword);
        while (!(Templates.templatesTab.isExisting())) {
            await Templates.theCaseWork.refresh(); // Consider waitUntil
            if (await Templates.templatesTab.isExisting()) {
                await Templates.openTemplatesTab();
                break;
            }
            if (await Templates.mainMenu.isExisting()) {
                await Templates.openTemplatesMenuBtn();
                break;
            }
            if (await Templates.closedExpandNav.isExisting()) {
                await Templates.openTemplatesExpandNav();
                break;
            }
        }
        await Templates.openAddMilestone();
        await Templates.abortNewEvent('Jaleel');
        await expect(Templates.tableCheck(Templates.abortEventName).not.toExist());
    });
    it('cancels Add/Edit Task in Milestone', async () => {
        await Templates.abortNewTask('Ryan', 'Martin');
        await expect(Templates.tableCheck(Templates.abortNewTaskName).not.toExist());
    });
    it('cancels Create/Edit Milestone', async () => {
        await Templates.abortNewMilestone('Jason');
        await expect(Templates.tableCheck(Templates.abortNewMilestoneName).not.toExist());
    });
});
describe('Text Field Tests', () => {
    describe('Create/Edit Milestone', () => {
        describe('Milestone Name', () => {
            it('displays red border and appropriate error message when empty', async () => {
                await Templates.openAddMilestone();  
                await Templates.clearField(Templates.milestoneName);
                await expect.soft(Templates.milestoneNameInvalid).toExist();
                await expect.soft(Templates.milestoneNameErrorMessage).toHaveText('Milestone name is a required field.');
            });
            it('displays red border and appropriate error message when given invalid inputs', async () => {
                await Templates.enterValue(Templates.milestoneName, '$');
                await expect.soft(Templates.milestoneNameInvalid).toExist();
                await expect.soft(Templates.milestoneNameErrorMessage).toHaveText('Contains invalid characters');
                await Templates.enterValue(Templates.milestoneName, Templates.fiftyOneChars);
                await expect.soft(Templates.milestoneNameInvalid.toExist());
                await expect.soft(Templates.milestoneNameErrorMessage).toHaveText('50 character limit reached.');
            });
            it('accepts submission with valid inputs', async () => {
                await Templates.milestoneName.setValue(Templates.fiftyChars);
                await Templates.submitMilestone();
                await expect(Templates.tableCheck(Templates.fiftyChars)).toExist();
            });
        });
        describe('Description & Deliverables', () => {
            it('updates character counter for each character entered', async () => {
                await Templates.openAddMilestone();
                await Templates.counterCheck(Templates.milestoneDescription, Templates.generateRandomString(10), 800);
                await Templates.counterCheck(Templates.milestoneDeliverables, Templates.generateRandomString(10), 1000);
                await expect(Templates.counterCheck(Templates.milestoneDescription, Templates.generateRandomString(10), 800)).toExist();
                await expect(Templates.counterCheck(Templates.milestoneDeliverables, Templates.generateRandomString(10), 1000)).toExist();
            });
            it('enforces character limit and displays red border and appropriate error message when reached', async () => {
                await expect.soft(Templates.milestoneDescInvalid).toExist();
                await expect.soft(Templates.milestoneDescErrorMessage).toExist();
            });
        });
        describe('Due Days from Created', () => {
            it('has placeholder text when empty', async () => {
                await Templates.clearField(Templates.milestoneDueDaysFromCreated);
                await expect(Templates.placeholderCheck(Templates.milestoneDueDaysFromCreated, 0)).toExist();
            });
            it('rejects non-numerical inputs and displays red border and appropriate error message', async () => {
                await Templates.milestoneDueDaysFromCreated.setValue(generateRandomAlphaString(1))
                await expect.soft(Templates.redBorderCheck(Templates.milestoneDueDaysFromCreated)).toExist();
                await expect.soft(Templates.errorMessageCheck('Enter a number')).toExist();
            });
            it('accepts up to fifty digits and displays red border and appropriate error message for reaching limit', async () => {
                await Templates.milestoneDueDaysFromCreated.setValue(Templates.generateRandomNumberString(51));
                await expect.soft(Templates.redBorderCheck(Templates.milestoneDueDaysFromCreated)).toExist();
                await expect.soft(Templates.errorMessageCheck('50 character limit reached')).toExist();
            });
            it('submits with valid inputs', async () => {
                await Templates.validMilestoneDueDaysCheck('test', Templates.generateRandomNumberString(50));
                await expect(tableCheck('test')).toExist();
            });
        });
    });
    describe('Add Event Text Fields', () => {
        describe('Event Name', () => {
            it('displays red border and appropriate error message when left empty', async () => {
                await Templates.openAddMilestone();
                await Templates.addEvent.click();
                await Templates.unfocus();
                await expect.soft(Templates.redBorderCheck(Templates.eventName)).toExist();
                await expect.soft(Templates.errorMessageCheck('Event Name is a required field.'))
            });
            it('displays red border and appropriate error message when 50 character limit reached', async () => {
                await Templates.eventName.click();
                await Templates.eventName.setValue(Templates.generateRandomString(51));
                await expect.soft(Templates.redBorderCheck(Templates.eventName)).toExist();
                await expect(Templates.errorMessageCheck('Max 50 characters'));
            });
            it('submits with valid inputs', async () => {
                await Templates.validEventNameCheck('R');
                await expect(Templates.tableCheck('R')).toExist();
            });
        });
        describe('Days from Created', () => {
            it('displays placeholder "0" when empty', async () => {
                await Templates.clearField(Templates.eventDaysFromCreated);
                await expect(Templates.placeholderCheck(Templates.eventDaysFromCreated, 0)).toExist();
            });
            it('displays red border and appropriate error message for non-numerical inputs', async () => {
                await Templates.eventDaysFromCreated.setValue(generateRandomAlphaString(1));
                await expect.soft(Templates.redBorderCheck(Templates.eventDaysFromCreated)).toExist();
                await expect.soft(Templates.errorMessageCheck('Please enter a number.'));
            });
            it('displays red border and appropriate error message for reaching the character limit', async () => {
                await Templates.eventDaysFromCreated.setValue(generateRandomNumberString(51))
                await expect.soft(Templates.redBorderCheck(Templates.eventDaysFromCreated)).toExist();
                await expect.soft(Templates.errorMessageCheck('50 character limit reached')).toExist();
            });
            it('submits with valid inputs', async () => {
                await Templates.validEventDaysfromCheck('Deven', '1');
                await expect(Templates.tableCheck('1')).toExist();
            });
        });
        describe('Description', () => {
            it('updates character counter for each character entered', async () => {
                await Templates.counterCheck(Templates.eventDescription, 'Ben', 200);
                await expect(Templates.counterCheck(eventDescription, 'Ben', 200)).toExist();
            });
            it('produces red border and error message when character limit reached', async () => {
                await Templates.eventDescription.setValue(generateRandomString(201));
                await expect.soft(Templates.redBorderCheck(Templates.eventDescription)).toExist();
                await expect.soft(Templates.errorMessageCheck('200 character limit reached'));
            });
            it('allows submission with valid inputs', async () => {
                await Templates.validEventDescCheck('David', 'Ryan');
                await expect(Templates.tableCheck('Ryan')).toExist();
            });
        });
    });
    describe('Add/Edit Task in Milestone Text Fields', () => {
        describe('Title', () => {
            it('produces red border and error message when left empty', async () => {
                await Templates.addTask.click();
                await Templates.taskTitle.click();
                await Templates.unfocus();
                await expect.soft(Templates.redBorderCheck(Templates.taskTitle)).toExist();
                await expect.soft(Templates.errorMessageCheck('Task title is a required field.')).toExist();

            });
            it('produces no border with one character', async () => {
                await Templates.taskTitle.click();
                await Templates.taskTitle.setValue(generateRandomString(1));
                await expect(Templates.redBorderCheck(Templates.taskTitle)).not.toExist();
            });
            it('produces red border and error message when character limit reached', async () => {
                await Templates.taskTitle.setValue(generateRandomString(151))
                await expect(Templates.redBorderCheck(Templates.taskTitle)).toExist();
                await expect(Templates.errorMessageCheck('Max 150 characters')).toExist();
            });
        });
        describe('Description', () => {
            it('displays red border and error message when blank', async () => {
                await Templates.taskTitle.setValue(generateRandomString(1));
                await expect(Templates.redBorderCheck(Templates.taskDescription)).toExist();
                await expect(Templates.errorMessageCheck('Task text is a required field.'));
            });
            it('allows up to 500 characters', async () => {
                await Templates.counterCheck(Templates.taskDescription, generateRandomString(501), 500);
                await expect(Templates.counterCheck(Templates.taskDescription, generateRandomString(500), 500)).toExist()
            });
            it('displays red border and error message when character limit reached', async () => {
                await expect.soft(Templates.redBorderCheck(Templates.taskDescription)).toExist();
                await expect.soft(Templates.errorMessageCheck('500 character limit reached'));
            });
        });
    });
});
describe('Table Tests', () => {
    describe('Events Table', () => {
        it('adds, edits, and removes events', async () => {
            await Templates.taskCancel.click();
            await Templates.addOrEditEvent(true, 'a', '', '', false);
            await expect(Templates.tableCheck('a'));
            await Templates.editFromMore();
            await Templates.addOrEditEvent(false, 'a', '', '', true);
            await expect(Templates.tableCheck('Yes'));
            await Templates.deleteFromMore();
            await expect(Templates.tableCheck('Yes')).not.toExist();
        });
    });
    describe('Tasks Table', () => {
        it('adds, edits, and removes tasks', async () => {
            await Templates.eventCancel.click();
            await Templates.addOrEditTask(true, 'a', '', '', false);
            await expect(Templates.tableCheck('a'));
            await Templates.editFromMore();
            await Templates.addOrEditTask(false, 'a', '', '', true);
            await expect(Templates.tableCheck('Non-Billable'));
            await Templates.deleteFromMore();
            await expect(Templates.tableCheck('Non-Billable')).not.toExist();
        });
    });
});