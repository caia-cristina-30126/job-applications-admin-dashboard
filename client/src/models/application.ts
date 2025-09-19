export type ApplicationStatus =
    "APPLIED" | "REJECTED"

export interface Application {
    jobId: number
    counts: {
        applied?: number
        rejected?: number
    };
}

