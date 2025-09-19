import { useEffect, useState } from 'react';
import './App.css';
import { applicationsResponse } from './api';
import { ApplicationCard } from './components/Card';
import { Application } from './models/application';

function App() {

  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState("")
  const [filtersOn, setFiltersOn] = useState(false)

  useEffect(() => {
    applicationsResponse(statusFilter)
      .then((items) => setApplications(items))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [statusFilter])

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
  }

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
      <p style={{ fontSize: "14px", color: "#555", marginBottom: "8px" }}>
        Only jobs with at least 1 application in the selected status will be shown.
      </p>
      <div>
        <label htmlFor="statusFilter" >
          Status Filter:
        </label>
        <select
          id="statusFilter"
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setFiltersOn(true) }}
          style={{ padding: "4px 8px", marginRight: "8px" }}
        >
          <option value="">Select status</option>
          <option value="applied">applied</option>
          <option value="rejected">rejected</option>
        </select>
      </div>

      <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <input
          type="checkbox"
          checked={filtersOn}
          onChange={() => {
            setFiltersOn((prev) => {

              const newFiltersOn = !prev
              if (newFiltersOn === false) {
                setStatusFilter("")
              }
              return newFiltersOn
            })
          }}
        />
        Show filtered applications
      </label>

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
  )
}

export default App;
