import { expect } from '@wdio/globals';
import Credentials from '../pageobjects/credentials.js';
import Login from '../pageobjects/login.js';
import Templates from '../pageobjects/templates.js';

describe('Cancel Unsaved Changes in Milestone/Sub-Modals', () => {
    it('cancels Add Event', async () => {
        const testEventName = 'Jaleel';
        await Login.login(Credentials.testUsername,Credentials.testPassword);
        await Templates.getTemplateButton();
        await Templates.openAddMilestone(); 
        await Templates.abortNewEvent(testEventName);
        await expect(Templates.getRowText(testEventName).not.toExist());
    });
    it('cancels Add/Edit Task in Milestone', async () => {
        const testTaskTitle = 'Ryan';
        const testTaskDescription = 'Martin';
        await Templates.addMilestone.click();
        await Templates.abortNewTask(testTaskTitle, testTaskDescription);
        await expect(Templates.getRowText(testTaskTitle).not.toExist());
    });
    it('cancels Create/Edit Milestone', async () => {
        const testMilestoneName = 'Jason'
        await Templates.addMilestone.click();
        await Templates.abortNewMilestone(testMilestoneName);
        await expect(Templates.getRowText(testMilestoneName).not.toExist());
    });
});
describe('Table Tests', () => {
    describe('Events Table', () => {
        it('adds, edits, and removes events', async () => {
            await Templates.addMilestone.click();
            await Templates.createEvent('a', '', '', false);
            await expect(Templates.getRowText('a')).toExist();
            await Templates.editFromMore();
            await Templates.addOrEditEvent('a', '', '', true);
            await expect(Templates.getRowText('Yes'));
            await Templates.deleteFromMore();
            await expect(Templates.getRowText('Yes')).not.toExist();
        });
    });
    describe('Tasks Table', () => {
        it('adds, edits, and removes tasks', async () => {
            await Templates.addTask.click();
            await Templates.createTask('a', '', '', false);
            await expect(Templates.tableCheck('a')).toExist();
            await Templates.editFromMore();
            await Templates.createTask('a', '', '', true);
            await expect(Templates.tableCheck('Non-Billable')).toExist();
            await Templates.deleteFromMore();
            await expect(Templates.tableCheck('Non-Billable')).not.toExist();
        });
    });
});