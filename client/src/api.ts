import { Application } from "./models/application";

const API_URL = "http://localhost:8080";


export const applicationsResponse = async (): Promise<Application[]> => {
    const response = await fetch(`${API_URL}/api/applications/count`);
    if (!response.ok) {
        throw new Error('Failed to fetch data');
    }
    return response.json();
};