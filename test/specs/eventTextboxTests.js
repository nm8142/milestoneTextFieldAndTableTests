import { expect } from '@wdio/globals';
import Credentials from '../pageobjects/credentials.js';
import Login from '../pageobjects/login.js';
import Templates from '../pageobjects/templates.js';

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