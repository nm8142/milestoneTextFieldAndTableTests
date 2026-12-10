import { expect } from '@wdio/globals';
import Credentials from '../pageobjects/credentials.js';
import Login from '../pageobjects/login.js';
import Templates from '../pageobjects/templates.js';

describe('Create/Edit Milestone', () => {
        describe('Milestone Name', () => { 
            it('displays red border and appropriate error message when empty', async () => {
                await Login.theCaseWork;
                await Login.login(Credentials.testUsername,Credentials.testPassword);
                await Templates.getTemplateButton();
                await Templates.openAddMilestone();  
                await Templates.clearMilestoneName();
                await expect.soft(Templates.getRedBorder(Templates.milestoneName)).toExist();
                await expect.soft(Templates.getErrorMessage('Milestone name is a required field.')).toExist();
            });
            it('displays red border and appropriate error message when given invalid inputs', async () => {
                const specialChars = Templates.generateRandomString(3,'special');
                const fiftyChars = Templates.generateRandomString(50, 'alphanum');
                const testStrings = [specialChars, fiftyChars];
                const errorMessages = ['Contains invalid characters','50 character limit reached'] // Confirm with Bryce that second message is desired.
                for (i = 0; i < errorMessages.length; i++) {
                    await Templates.milestoneName.setValue(testStrings[i]);
                    await expect(Templates.getRedBorder(Templates.milestoneName)).toExist();
                    await expect(Templates.getErrorMessage(errorMessages[i])).toExist();
                }
            });
            it('accepts submission with valid inputs', async () => {
                const testString = Templates.generateRandomString(50, 'alphanum');
                await Templates.milestoneName.setValue(testString);
                await Templates.submitMilestone();
                await expect(Templates.getRowText(testString)).toExist();
            });
        });
        describe('Description & Deliverables', () => {
            it('updates character counter and displays red border and appropriate error message', async () => {
                const testString = Templates.generateRandomString(10);
                const selectors = [Templates.milestoneDescription, Templates.milestoneDeliverables];
                const charLimits = [800, 1000];
                await Templates.openAddMilestone();
                for (i = 0; i < selectors.length; i++) {
                    await expect(Templates.getCharacterCount(selectors[i], testString, charLimits[i])).toExist();
                    await expect.soft(Templates.getRedBorder(selectors[i])).toExist(); // Confirm with Bryce
                    await expect.soft(Templates.getErrorMessage(`${charLimits[i]} character limit reached`)); // Confirm with Bryce
                }
            });
        describe('Due Days from Created', () => {
            it('has placeholder text when empty', async () => {
                await Templates.clearField(Templates.milestoneDueDaysFromCreated);
                await expect($(Templates.placeholderSelector(Templates.milestoneDueDaysFromCreated, 0))).toExist();
            });
            it('rejects non-numerical inputs and displays red border and appropriate error message', async () => {
                const testString = Templates.generateRandomString(1, 'alpha');
                await Templates.milestoneDueDaysFromCreated.setValue(testString);
                await expect(Templates.getRedBorder(Templates.milestoneDueDaysFromCreated)).toExist();
                await expect(Templates.getErrorMessage('Due Days from Created must be a number')).toExist();
            });
            it('accepts up to fifty digits and displays red border and appropriate error message for reaching limit', async () => {
                const testString = Templates.generateRandomString(51,'num');
                await Templates.milestoneDueDaysFromCreated.setValue(testString);
                await expect.soft(Templates.getRedBorder(Templates.milestoneDueDaysFromCreated)).toExist();
                await expect.soft(Templates.getErrorMessage('50 character limit reached')).toExist(); // Confirm with Bryce
            });
            it('submits with valid inputs', async () => {
                await Templates.createMilestone('test', '','123','');
                await expect(getRowText('123')).toExist();
            });
        });
    });
});