import { expect } from '@wdio/globals';
import Credentials from '../pageobjects/credentials.js';
import Login from '../pageobjects/login.js';
import Templates from '../pageobjects/templates.js';

describe('Create/Edit Milestone', () => {
        describe('Milestone Name', () => { 
            it('displays red border and appropriate error message when empty', async () => {
                await Login.login(Credentials.testUsername,Credentials.testPassword);
                await Templates.openAddMilestone();  
                await Templates.clearField(Templates.testIDSelector('input','milestone-template-name-input'));
                await expect.soft(Templates.redBorderCheck(Templates.testIDSelector('input','milestone-template-name-input'))).toExist();
                await expect.soft(Templates.errorMessageCheck('Milestone name is a required field.')).toExist();
            });
            it('displays red border and appropriate error message when given invalid inputs', async () => {
                await expect.soft(Templates.redBorderCheck()).toExist();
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