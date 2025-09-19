import { saveAll } from "../dataAccess/applicationsDataAccess"
import { Application, getApplicationsGroupedBy } from "./applicationsService"

export const importApplications = (data: Application[]) => {
    // save all data
    saveAll(data)

    // get grouped applications
    const groupedApplications = getApplicationsGroupedBy()

    return groupedApplications
}

