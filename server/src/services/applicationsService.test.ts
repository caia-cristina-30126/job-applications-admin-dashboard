import { getAll } from "../dataAccess/applicationsDataAccess"
import { Application } from "../types/application"
import { getApplicationsFilteredByStatus, getApplicationsGroupedBy } from "./applicationsService"

jest.mock('../dataAccess/applicationsDataAccess', () => ({
    getAll: jest.fn(),
}))
describe('applicationsService', () => {
    const dummyGroupedApplications: {
        jobId: number;
        counts: {
            applied?: number
            rejected?: number
        };
    }[] = [{
        jobId: 1,
        counts: {
            applied: 2,
            rejected: 1
        }
    },
    {
        jobId: 2,
        counts: {
            applied: 1,

        }
    }, {
        jobId: 3,
        counts: {
            applied: 1,
        }
    },
    {
        jobId: 4,
        counts: {}
    }]

    describe('#getApplicationsGroupedBy', () => {
        const dummyApplications: Application[] = [{
            applicantId: 1,
            jobId: 1,
            status: 'APPLIED'
        },
        {
            applicantId: 2,
            jobId: 1,
            status: 'REJECTED'
        }, {
            applicantId: 3,
            jobId: 2,
            status: 'APPLIED'
        }, {
            applicantId: 3,
            jobId: 3,
            status: 'APPLIED'
        },
        {
            applicantId: 4,
            jobId: 4,
        },
        {
            applicantId: 5,
            jobId: 4,
        }]

        it('returns an empty list when local file that stores applications is empty.', () => {
            (getAll as jest.Mock).mockReturnValue([])
            expect(getApplicationsGroupedBy()).toEqual([])
        })

        it('returns a list of applications grouped by job id by default.', () => {
            (getAll as jest.Mock).mockReturnValue(dummyApplications)
            expect(getApplicationsGroupedBy()).toEqual(dummyGroupedApplications)
        })

        it('throws a an error when applications must be grouped by applicant id.', () => {
            expect(() => getApplicationsGroupedBy('APPLICANT')).toThrow('Not implemented')
        })

        it('throws a an error when filter in neither job nor applicant.', () => {
            expect(() => getApplicationsGroupedBy('TEST' as any)).toThrow('Applications can be grouped either by job or applicant.')
        })

    })

    describe('#getApplicationsFilteredByStatus', () => {

        it('returns an empty list when application prop is empty.', () => {
            expect(getApplicationsFilteredByStatus([], 'APPLIED')).toEqual([])
        })

        it(`returns a list containing applications with at least 1 'applied' status.`, () => {
            expect(getApplicationsFilteredByStatus(dummyGroupedApplications as any, 'APPLIED')).toStrictEqual([
                {
                    jobId: 1,
                    counts: {
                        applied: 2,
                        rejected: 1
                    }
                },
                {
                    jobId: 2,
                    counts: {
                        applied: 1,

                    }
                }, {
                    jobId: 3,
                    counts: {
                        applied: 1,
                    }
                }])
        })

        it('throws a an error when filter in neither applied nor rejected.', () => {
            expect(() => getApplicationsFilteredByStatus(dummyGroupedApplications as any, 'test' as any)).toThrow('Applications can be filtered either by applied or rejected.')
        })


    })
})