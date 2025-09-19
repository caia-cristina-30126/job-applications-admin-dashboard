import express, { Request, Response } from 'express';
import { getApplicationsGroupedBy } from './services/applicationsService';
import { importApplications } from './services/importService';
import { ApplicationStatus } from './types/application';
import { GroupedBy } from './types/groupedBy';

const app = express();
app.use(express.json())
const PORT = process.env.PORT || 8080;

app.get('/api/probe', (req: Request, res: Response) => {
  res.status(200).send('Server is up and running!');
});

app.post('/api/import/applications', (req: Request, res: Response) => {
  const reqBody = req.body

  const result = importApplications(reqBody)
  res.status(200).send(result);
});

app.get('/api/applications/count', (req, res) => {
  const queryParams = req.query
  const groupedBy = (queryParams.groupedBy as string)?.toUpperCase() as GroupedBy
  const status = (queryParams.status as string)?.toUpperCase() as ApplicationStatus

  const result = getApplicationsGroupedBy(groupedBy, status)
  res.status(200).send(result);

});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


