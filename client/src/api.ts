import { Application } from "./models/application";

export const applicationsResponse = async (statusFilter?: string): Promise<Application[]> => {
    console.log("status filter", statusFilter)
    const response = await fetch(`http://localhost:8080/api/applications/count?status=${statusFilter}`)
    if (!response.ok) {
        throw new Error('Failed to fetch data')
    }
    return response.json();
}