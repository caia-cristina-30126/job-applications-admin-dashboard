import { useEffect, useState } from 'react';
import './App.css';
import { applicationsResponse } from './api';
import { ApplicationCard } from './components/Card';
import { Application } from './models/application';

function App() {

  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    applicationsResponse()
      .then((items) => setApplications(items))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const pageContainerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    padding: "16px",
    fontFamily: "Arial, sans-serif",
  }

  const titleStyle: React.CSSProperties = {
    fontSize: "32px",
    fontWeight: "bold",
    margin: 'auto'
  };

  const applicationsContainerStyle: React.CSSProperties = {
    display: "flex",
    flexWrap: "wrap",
    gap: "5px",
    margin: 'auto',
    marginTop: '3rem'
  }

  return (
    <div style={pageContainerStyle}>
      <div style={titleStyle}>Applications</div>
      <div style={applicationsContainerStyle}>
        {loading ? (
          <h6>Loading...</h6>
        ) : error ? (
          <span className="text-red-500">{error}</span>
        ) : (
          applications.map((application) => (
            <ApplicationCard key={application.jobId} application={application} />
          ))
        )}
      </div>
    </div>
  );
}

export default App;
