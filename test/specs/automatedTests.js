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
            it('accepts up to fifty digits', async () => {
                
            });
            it('rejects non-numerical inputs and displays appropriate error message', () => {

            });
        });
    });
    describe('Add Event Text Fields', () => {
        describe('Event Name', () => {
            it('accepts up to 50 characters', async () => {

            });
            it('displays red border and appropriate error message when left empty', async () => {

            });
            it('displays red border and appropriate error message when character limit reached', async () => {

            });
        });
        describe('Days from Created', () => {
            it('accepts up to fifty digits', async () => {

            });
            it('rejects non-numerical inputs', async () => {

            });
            it('displays red border and appropriate error message for invalid inputs', async () => {

            });
        });
        describe('Description', () => {
            it('updates character counter for each character entered', async () => {

            });
            it('accepts up to 200 characters', async () => {

            });
            it('allows submission with valid inputs', async () => {

            });
            it('produces red border and error message when character limit reached', async () => {

            });
        });
    });
    describe('Add/Edit Task in Milestone Text Fields', () => {
        describe('Task Title', () => {
            it('produces red border and error message when empty', async () => {

            });
            it('enforces 150-character limit', async () => {

            });
            it('produces red border and error message when character limit reached', async () => {

            });
        });
        describe('Description', () => {
            it('allows up to 500 characters', async () => {

            });
            it('updates character counter for each character entered', async () => {

            });
            it('displays red border and error message when blank', async () => {

            });
            it('displays red border and error message when character limit reached', async () => {

            });
        });
    });
});
describe('Table Tests', () => {
    describe('Events Table', () => {
        it('adds, edits, and removes events', async () => {

        });
    });
    describe('Tasks Table', () => {
        it('adds, edits, and removes tasks', async () => {

        });
    });
});