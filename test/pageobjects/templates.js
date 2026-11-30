import Parent from './parent.js';

class Templates extends Parent {
    // GETTERS
        get newTemplate () {
            return $('button[data-testid="case-templates-new-template-button"]');
            }
        get addMilestone () {
            return $('button[data-testid="link-button-Add Milestone"]');
            }
        // CREATE/EDIT MILESTONE
            get milestoneName () {
                return $('input[data-testid="milestone-template-name-input"]');
            }
            get milestoneDescription () {
                return $('textarea[data-testid="milestone-template-description-input"]');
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
        // ADD/EDIT TASK IN MILESTONE
            get addTask () {
                return $('button[data-testid="link-button-Add Task"]');
            }
            get billableCheckbox () {
                return $('button')
            }
    // FUNCTIONS
        openAddMilestone () {
        this.templatesTab.click();
        this.addMilestone.click();
    }

}

export default new Templates();