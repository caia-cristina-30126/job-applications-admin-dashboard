import { getAll } from "../dataAccess/applicationsDataAccess"
import { Application, ApplicationStatus } from "../types/application"
import { GroupedBy } from "../types/groupedBy"

export const getApplicationsGroupedBy = (groupedBy: GroupedBy = 'JOB') => {

    const applications = getAll()

    let groupedApplications
    switch (groupedBy) {
        case "JOB": groupedApplications = groupByJob(applications); break;
        case "APPLICANT": throw Error("Not implemented");
        default: throw Error("Applications can be grouped either by job or applicant.")
    }

    return groupedApplications
}


const groupByJob = (applications: Application[]) => {

    let result = []
    const appliedJobMap = new Map<number, number>()
    const rejectedJobMap = new Map<number, number>()
    const jobIdList = new Set<number>()

    applications.forEach((application) => {
        jobIdList.add(application.jobId)
        if (application.status) {
            const existing = appliedJobMap.get(application.jobId);
            if (existing == undefined) {
                appliedJobMap.set(application.jobId, 1);
            } else {
                appliedJobMap.set(application.jobId, existing + 1)
            }

            if (application.status.toUpperCase() === 'REJECTED') {
                const existing = rejectedJobMap.get(application.jobId);
                if (existing == undefined) {
                    rejectedJobMap.set(application.jobId, 1);
                } else {
                    rejectedJobMap.set(application.jobId, existing + 1)
                }
            }
        }
    })

    for (const jobId of jobIdList.values()) {
        result.push({ jobId, counts: { applied: appliedJobMap.get(jobId), rejected: rejectedJobMap.get(jobId) } })
    }

    return result
}

export const getApplicationsFilteredByStatus = (applications: {
    jobId: number;
    counts: {
        applied: number | undefined;
        rejected: number | undefined;
    };
}[], statusFilter: ApplicationStatus) => {

    let result
    switch (statusFilter) {
        case "APPLIED": result = applications.filter((application) => application.counts.applied); break
        case "REJECTED": result = applications.filter((application) => application.counts.rejected); break
        default: throw Error("Applications can be filtered either by applied or rejected.")
    }

    return result

}

