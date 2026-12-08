import { expect } from '@wdio/globals';
import Credentials from '../pageobjects/credentials.js';
import Login from '../pageobjects/login.js';
import Templates from '../pageobjects/templates.js';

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