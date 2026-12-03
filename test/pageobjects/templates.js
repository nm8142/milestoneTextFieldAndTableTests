import Parent from './parent.js';
import { Key } from 'webdriverio'

class Templates extends Parent {
    // GETTERS
        get newTemplate () {
            return $('button[data-testid="case-templates-new-template-button"]');
            }
        get addMilestone () {
            return $('button[data-testid="link-button-Add Milestone"]');
            }
        get createdMilestone () {
            return $('div[role="rowgroup"].fui-DataGridBody.fui-TableBody.___1iumf1s.ftgm304.f5zp4f.f1p9o1ba.fly5x3f.f1dswu5g.fdclmfp.f18wj7mp.faxpca8.fqau7xy.f1xlgggw.fniynbn.fuqy72e.f157guqj > div'); // Missing selector
        }
        // CREATE/EDIT MILESTONE
            get milestoneName () {
                return $('input[data-testid="milestone-template-name-input"]');
            }
            get milestoneNameInvalid () {
                return $('input[data-testid="milestone-template-name-input"][aria-invalid="true"]');
            }
            get milestoneNameErrorMessage () {
                return $('div.fui-Field__validationMessage.r5c4z9l.___1bt1r9m.f1hcrxcs.frawy03');
            }
            get milestoneDescription () {
                return $('textarea[data-testid="milestone-template-description-input"]');
            }
            get milestoneDescErrorMessage () {
                return $(''); // Not sure what to put here; the site doesn't have this yet.
            }
            get milestoneDescCharCount () {
                return $('div#field-rmf__hint.fui-Field__hint.r5c4z9l');
            }
            get milestoneDueDaysFromCreated () {
                return $('input[data-testid="milestone-template-due-days-input"]');
            }
            get milestoneDeliverables () {
                return $('textarea[data-testid="milestone-template-deliverables-input"]');
            }
            get milestoneDelCharCount () {
                return $('div#field-rmg__hint');
            }
            get milestoneSubmit () {
                return $('button[data-testid="milestone-template-submit-button"]');
            }
            get milestoneCancel () {
                return $('button[data-testid="milestone-template-cancel-button"]');
            }
        // ADD EVENT
            get addEvent () {
                return $('button[data-testid="link-button-Add Event"]');
            }
            get eventName () {
                return $('input[name="eventName"]');
            }
            get eventDaysFromCreated () {
                return $('input[name="daysFromRetained"]');
            }
            get eventIsDueDateCheckbox () {
                return $('input#checkbox-rnp');
            }
            get eventDescription () {
                return $('textarea#field-rnq__control');
            }
            get eventDescCharCount () {
                return $('div#field-rnq__hint');
            }
            get saveEventTemplate () {
                return $('button[data-testid="event-template-dialog-save"]');
            }
            get eventCancel () {
                return $('button[data-testid="event-template-dialog-cancel"]');
            }
            get eventOrTask1 () {
                return $('div:first-child.fui-DataGridRow.fui-TableRow.___x1vas00.f19n0e5.f1ewtqcl.f1jazu75.f1xeqee6.f1dxfoyt.f2krc9w.f1wfn5kd.f1g4hkjv.f15ngxrw.fjbbrdp.f1t94bn6.feu1g3u.f1uorfem.fw60kww.f1v3eptx.f8gmj8i.f1ap8nzx.f1igan7k.fjag8bx.f1facbz3.f22iagw.f122n59.fg1dust.fv1gydk');
            }
            get eventOrTask2 () {
                return $('div:last-child.fui-DataGridRow.fui-TableRow.___x1vas00.f19n0e5.f1ewtqcl.f1jazu75.f1xeqee6.f1dxfoyt.f2krc9w.f1wfn5kd.f1g4hkjv.f15ngxrw.fjbbrdp.f1t94bn6.feu1g3u.f1uorfem.fw60kww.f1v3eptx.f8gmj8i.f1ap8nzx.f1igan7k.fjag8bx.f1facbz3.f22iagw.f122n59.fg1dust.fv1gydk');
            }
            get eventsOrTasks () {
                return [
                    this.eventOrTask1,
                    this.eventOrTask2
                ];
            }
            get eventOrTaskMore1 () {
                return $(''); // Missing selector
            }
            get eventOrTaskMore2 () {
                return $(''); // Missing selector
            }
        // ADD/EDIT TASK IN MILESTONE
            get addTask () {
                return $('button[data-testid="link-button-Add Task"]');
            }
            get billableCheckbox () {
                return $('button[data-testid="task-template-dialog-billable-button"]');
            }
            get taskTitle () {
                return $('input[data-testid="task-template-dialog-title"]');
            }
            get taskDescription () {
                return $('textarea[data-testid="task-template-dialog-textarea"]');
            }
            get taskDescCharCount () {
                return $('div#field-rnv__hint');
            }
    // FUNCTIONS

        async openAddMilestone () {
        await this.newTemplate.click();
        await this.addMilestone.click();
        }
        async clearField (selector) {
            const modifier = process.platform === 'darwin' ? Key.Command : Key.Control;
            await selector.click();
            await browser.keys([modifier, 'a']);
            await browser.keys([Key.Backspace]);
            await browser.keys([Key.Tab]);
        }
        enterValue (selector, yourValue) {
            selector.setValue(yourValue);
        }
        async createNewMilestone () {
            await this.milestoneSubmit.click();
        }


}

export default new Templates();