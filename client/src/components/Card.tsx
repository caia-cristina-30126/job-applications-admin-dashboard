import { Application } from "../models/application";

interface Props {
    application: Application;
}

const cardStyle: React.CSSProperties = {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "16px",
    margin: "0.5rem",
    width: "10rem",
    height: "10rem",
}

export const ApplicationCard = ({ application }: Props) =>
    <div style={cardStyle}>
        <h2 className="text-sm font-bold"></h2>

        <h3>Job {application.jobId}</h3>
        <h4> applied:{application.counts.applied ?? '0'}</h4>
        <h4> rejected:{application.counts.rejected ?? '0'}</h4>

    </div>