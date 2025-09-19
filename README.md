Admin Dashboard - Job Applications 

This repository contains the code for an Admin Dashboard for managing job applications. The project is divided into two main folders:
- server – Node.js/Express backend
- client – React frontend

Server Structure:
The server follows a 3-layer architecture:
- API Layer – Handles HTTP requests.
- Services Layer – Contains business logic.
- Data Access Layer – Handles reading/writing data.

The server exposes two APIs:

1. Import & Retrieve Applications (/api/import/applications): 
This API allows importing new applications and retrieving existing ones.

- Importing Applications: The API accepts a specific data format (example below). Requests can be made via Postman.
 
 example of a request:
 
 POST http://localhost:8080/api/import/applications; 
 
 Body raw JSON format:
 
[
 { "applicantId": 1, "jobId": 101, "status": "applied" },
 { "applicantId": 2, "jobId": 101, "status": "rejected" },
 { "applicantId": 3, "jobId": 102, "status": "applied" }
]

- Imported data is stored in: applications.json file
- Once stored, applications are grouped by job id.

Expected result:
[
 { "jobId": 101, "counts": { "applied": 1, "rejected": 1 } },
 { "jobId": 102, "counts": { "applied": 1 } }
]

2. Retrieve & Filter (by status) Applications (/api/applications/count)

- Triggered by the client.
- Applications can be grouped using the query parameter 'groupedBy'. By default, applications are grouped by job (jobId). (Grouping by applicant id functionality is not implemented.)
- Supports filtering by status using the query parameter status ('applied' or 'rejected'). Client can send this query param. 

Example:

GET http://localhost:8080/api/applications?status=rejected

Client

The frontend is a simple React app with one page:
- Runs locally on localhost.
- Makes a single request to the backend API to fetch grouped applications.
- Can optionally send a query parameter to filter applications by status ('applied' or 'rejected').
- Displays the grouped applications in a simple view for the admin.
