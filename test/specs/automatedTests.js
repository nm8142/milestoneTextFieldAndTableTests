import { expect, browser } from '@wdio/globals';
import Credentials from '../pageobjects/credentials.js';
import Login from '../pageobjects/login.js';
import Templates from '../pageobjects/templates.js';

describe('Text Field Tests', () => {
    describe('Create/Edit Milestone Text Fields', () => {
        describe('Milestone Name', () => {
            it('Milestone has red border and appropriate error message when empty', async () => {
                await Login.theCaseWork;
                await Login.login(Credentials.testUsername, Credentials.testPassword);
                if (await Templates.templatesTab.waitForExist({ timeout: 5000, reverse: true })) {
                    await browser.refresh();
                }
                await (Login.theCasework).refresh();
                await Templates.openTemplatesTab();
                await Templates.openAddMilestone();  
                await Templates.clearField(Templates.milestoneName);
                await expect(Templates.milestoneNameInvalid).toExist();
                await expect(Templates.milestoneNameErrorMessage).toHaveText('Milestone name is a required field.');
            });
            // it('Milestone has red border and appropriate error message when given invalid inputs', async () => {
            //     await Templates.enterValue(Templates.milestoneName, '$');
            //     await expect(Templates.milestoneNameInvalid).toExist();
            //     await expect(Templates.milestoneNameErrorMessage).toHaveText('Contains invalid characters');
            //     await Templates.enterValue(Templates.milestoneName, 'Lorem ipsum neque officia aliqua dolorem nesciuntia');
            //     await Templates.milestoneNameInvalid.waitForExist({ timeout: 5000 });
            //     await expect(Templates.milestoneNameErrorMessage).toHaveText('50 character limit reached.');
            // });
        })
    })
})
    //     it('Milestone Name has red border with invalid inputs and accepts submission with valid inputs', async () => {
    //         await Templates.enterValue(Templates.milestoneName, 'Lorem ipsum neque officia aliqua dolorem nesciunti');
    //         await Templates.createNewMilestone();
    //         await expect(Templates.createNewMilestone).toExist();
    //     })
    // })
//     describe('Add Event Text Fields', () => {
//         it('should such and such', async () => {
        
//         })
//     })
//     describe('Add/Edit Task in Milestone Text Fields', () => {
//         it('should such and such', async () => {

//         })
//     })
// })
// describe('Table Tests', () => {
//     it('should such and such', async () => {

//         })
//     describe('Events Table Tests', () => {
//         it('should such and such', async () => {

//         })
//     })
//     describe('Tasks Table Tests', () => {
//         it('should such and such', async () => {

//         })
//     })
