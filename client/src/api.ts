import { Application } from "./models/application";

export const applicationsResponse = async (statusFilter?: string): Promise<Application[]> => {

    const response = await fetch(`http://localhost:8080/api/applications/count?status=${statusFilter}`)
    if (!response.ok) {
        throw new Error('Failed to fetch data')
    }
    return response.json();
}