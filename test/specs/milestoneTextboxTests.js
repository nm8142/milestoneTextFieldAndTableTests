import { expect } from '@wdio/globals';
import Credentials from '../pageobjects/credentials.js';
import Login from '../pageobjects/login.js';
import Templates from '../pageobjects/templates.js';

describe('Create/Edit Milestone', () => {
        describe('Milestone Name', () => { 
            it('displays red border and appropriate error message when empty', async () => {
                await Login.login(Credentials.testUsername,Credentials.testPassword);
                await Templates.openAddMilestone();  
                await Templates.clearMilestoneName();
                await expect.soft(Templates.redBorderCheck(Templates.milestoneName)).toExist();
                await expect.soft(Templates.errorMessageCheck('Milestone name is a required field.')).toExist();
            });
            it('displays red border and appropriate error message when given invalid inputs', async () => {
                await Templates.milestoneName.setValue(generateRandomString(3,'special'));
                await expect.soft(Templates.redBorderCheck(Templates.milestoneName)).toExist();
                await expect.soft(Templates.errorMessageCheck('Contains invalid characters')).toExist();
                await Templates.milestoneName.setValue(generateRandomString(50,'alphanum'));
                await expect.soft(Templates.errorMessageCheck('50 character limit reached')).toExist();
            });
            it('accepts submission with valid inputs', async () => {
                const testString = Templates.generateRandomString(50, 'alphanum');
                await Templates.milestoneName.setValue(testString);
                await Templates.submitMilestone();
                await expect(Templates.tableCheck(testString)).toExist();
            });
        });
        describe('Description & Deliverables', () => {
            it('updates character counter for each character entered', async () => {
                const testString = Templates.generateRandomString(10);
                await Templates.openAddMilestone();
                await Templates.counterCheck(Templates.testIDSelector('textarea','milestone-template-description-input'), testString, 800);
                await Templates.counterCheck(Templates.milestoneDeliverables, testString, 1000);
                await expect(Templates.counterCheck(Templates.milestoneDescription, testString, 800)).toExist();
                await expect(Templates.counterCheck(Templates.milestoneDeliverables, testString, 1000)).toExist();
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