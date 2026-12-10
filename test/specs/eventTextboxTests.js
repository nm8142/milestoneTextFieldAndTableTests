import { expect } from '@wdio/globals';
import Credentials from '../pageobjects/credentials.js';
import Login from '../pageobjects/login.js';
import Templates from '../pageobjects/templates.js';

describe('Add Event Text Fields', () => {
        describe('Event Name', () => {
            it('displays red border and appropriate error message when left empty', async () => {
                await Login.login(Credentials.testUsername,Credentials.testPassword);
                await Templates.getTemplateButton();
                await Templates.openAddMilestone(); 
                await Templates.addEvent.click();
                await Templates.unfocus();
                await expect.soft(Templates.getRedBorder(Templates.eventName)).toExist();
                await expect.soft(Templates.getErrorMessage('Event Name is a required field.'))
            });
            it('displays red border and appropriate error message when 50 character limit reached', async () => {
                await Templates.eventName.click();
                await Templates.eventName.setValue(Templates.generateRandomString(51));
                await expect.soft(Templates.getRedBorder(Templates.eventName)).toExist();
                await expect(Templates.getErrorMessage('Max 50 characters'));
            });
            it('submits with valid inputs', async () => {
                await Templates.createEvent('R', '', '', true);
                await expect(Templates.getRowText('R')).toExist();
            });
        });
        describe('Days from Created', () => {
            it('displays placeholder "0" when empty', async () => {
                await Templates.clearField(Templates.eventDaysFromCreated);
                await expect($(Templates.placeholderSelector(Templates.eventDaysFromCreated, 0))).toExist();
            });
            it('displays red border and appropriate error message for non-numerical inputs', async () => {
                await Templates.eventDaysFromCreated.setValue(generateRandomAlphaString(1));
                await expect.soft(Templates.getRedBorder(Templates.eventDaysFromCreated)).toExist();
                await expect.soft(Templates.getErrorMessage('Please enter a number.'));
            });
            it('displays red border and appropriate error message for reaching the character limit', async () => {
                await Templates.eventDaysFromCreated.setValue(generateRandomNumberString(51))
                await expect.soft(Templates.getRedBorder(Templates.eventDaysFromCreated)).toExist();
                await expect.soft(Templates.getErrorMessage('50 character limit reached')).toExist();
            });
            it('submits with valid inputs', async () => {
                await Templates.createEvent('Deven','','1',true);
                await expect(Templates.getRowText('1')).toExist();
            });
        });
        describe('Description', () => {
            it('updates character counter for each character entered', async () => {
                await Templates.getCharacterCount(Templates.eventDescription, 'Ben', 200);
                await expect(Templates.counterCheck(eventDescription, 'Ben', 200)).toExist();
            });
            it('produces red border and error message when character limit reached', async () => {
                await Templates.eventDescription.setValue(generateRandomString(201));
                await expect.soft(Templates.getRedBorder(Templates.eventDescription)).toExist(); // Confirm with Bryce that this will happen
                await expect.soft(Templates.getErrorMessage('200 character limit reached')); // Confirm with Bryce
            });
            it('allows submission with valid inputs', async () => {
                await Templates.createEvent('David', 'Ryan','',true);
                await expect(Templates.getRowText('Ryan')).toExist();
            });
        });
    });