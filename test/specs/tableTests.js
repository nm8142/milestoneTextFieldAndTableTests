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