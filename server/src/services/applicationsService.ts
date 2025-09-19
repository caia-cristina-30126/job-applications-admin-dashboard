import { getAll } from "../dataAccess/applicationsDataAccess"

export type GroupedBy = 'JOB' | 'APPLICANT'
export type ApplicationStatus =
    "APPLIED" | "REJECTED"


export const getApplicationsGroupedBy = (groupedBy: GroupedBy = 'JOB', status?: ApplicationStatus) => {

    const applications = getAll()

    let groupedApplications
    switch (groupedBy) {
        case "JOB": groupedApplications = groupByJob(applications, status); break;
        case "APPLICANT": throw Error("Not implemented");
        default: throw Error("Applications can be grouped either by job or applicant.")
    }

    return groupedApplications
}


export interface Application {
    applicantId: number
    jobId: number
    status?: ApplicationStatus
}


const groupByJob = (applications: Application[], statusFilter?: ApplicationStatus) => {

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

    switch (statusFilter) {
        case "APPLIED": result = result.filter((r) => r.counts.applied); break
        case "REJECTED": result = result.filter((r) => r.counts.rejected)

    }

    return result
}

