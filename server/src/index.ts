import express, { Request, Response } from 'express';

const app = express();

const PORT = process.env.PORT || 8080;

app.get('/api', (req: Request, res: Response) => {
  res.status(200).send('Hello from backend!');
});


app.get('/', (req, res) => {
  res.status(200).send('Hello, world!');
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


