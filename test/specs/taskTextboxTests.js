import { expect } from '@wdio/globals';
import Credentials from '../pageobjects/credentials.js';
import Login from '../pageobjects/login.js';
import Templates from '../pageobjects/templates.js';

describe('Add/Edit Task in Milestone Text Fields', () => {
        describe('Title', () => {
            it('produces red border and error message when left empty', async () => {
                await Login.login(Credentials.testUsername, Credentials.testPassword);
                await Templates.getTemplateButton();
                await Templates.openAddMilestone(); 
                await Templates.addTask.click();
                await Templates.unfocusTaskTitle();
                await expect.soft(Templates.getRedBorder(Templates.taskTitle)).toExist();
                await expect.soft(Templates.getErrorMessage('Task title is a required field.')).toExist(); // Will discuss with Bryce

            });
            it('produces no border with one character', async () => {
                const testString = generateRandomString(1, 'any');
                await Templates.taskTitle.click();
                await Templates.taskTitle.setValue(testString);
                await expect(Templates.getRedBorder(Templates.taskTitle)).not.toExist();
            });
            it('produces red border and error message when character limit reached', async () => {
                const testString = generateRandomString(151, 'any');
                await Templates.taskTitle.setValue(testString);
                await expect(Templates.getRedBorder(Templates.taskTitle)).toExist();
                await expect(Templates.getErrorMessage('Max 150 characters')).toExist();
            });
        });
        describe('Description', () => {
            it('displays red border and error message when blank', async () => {
                await Templates.clearField(Templates.taskDescription);
                await expect(Templates.getRedBorder(Templates.taskDescription)).toExist();
                await expect(Templates.getErrorMessage('Task text is a required field.')); // See if Bryce will change it to say "Description is a required field."
            });
            it('allows up to 500 characters', async () => {
                const overCharLimit = Templates.generateRandomString(501);
                const atCharLimit = Templates.generateRandomString(500);
                await Templates.counterCheck(Templates.taskDescription, overCharLimit, 500);
                await expect(Templates.counterCheck(Templates.taskDescription, atCharLimit, 500)).toExist()
            });
            it('displays red border and error message when character limit reached', async () => {
                await expect.soft(Templates.redBorderCheck(Templates.taskDescription)).toExist();
                await expect.soft(Templates.errorMessageCheck('500 character limit reached')); // Confirm with Bryce
            });
            it('submits with valid inputs', async () => {
                const taskDescription = 'description';
                await Templates.createTask('title', taskDescription, true);
                await expect(Templates.getRowText(taskDescription));
            });
        });
    });