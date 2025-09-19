export type ApplicationStatus =
    "APPLIED" | "REJECTED"

export interface Application {
    applicantId: number
    jobId: number
    status?: ApplicationStatus
}
