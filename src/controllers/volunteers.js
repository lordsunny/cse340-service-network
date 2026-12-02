import {getProjectDetails} from '../models/projects.js';
import {addVolunteer, removeVolunteer} from '../models/volunteers.js';
import {createVolunteerHandlers} from './volunteer-actions.js';
export const {processVolunteerSignup, processVolunteerRemoval} = createVolunteerHandlers({getProjectDetails, addVolunteer, removeVolunteer});
