
import { Link } from "react-router-dom"
import { CheckCircle, Clock, FileText } from "lucide-react"

function ApplicationStatus() {
  const steps = [
    {
      title: "Application Submitted",
      description: "Your application has been submitted successfully.",
      completed: true
    },
    {
      title: "Document Verification",
      description: "Your documents are waiting for verification.",
      completed: false
    },
    {
      title: "Application Review",
      description: "The admission team will review your application.",
      completed: false
    },
    {
      title: "Admission Decision",
      description: "Your admission result will be updated here.",
      completed: false
    }
  ]

  return (
    <div className="status-page">
      <div className="status-container">
        <div className="status-heading">
          <FileText size={35} />
          <h1>Application Status</h1>
          <p>Track your admission application progress.</p>
        </div>

        <div className="application-info">
          <div>
            <span>Application ID</span>
            <h3>APP2027001</h3>
          </div>

          <div>
            <span>Student Name</span>
            <h3>Student Name</h3>
          </div>

          <div>
            <span>Selected Course</span>
            <h3>B.Tech Computer Science</h3>
          </div>

          <div>
            <span>Current Status</span>
            <h3 className="pending-status">Under Process</h3>
          </div>
        </div>

        <h2>Application Progress</h2>

        <div className="status-timeline">
          {steps.map((step, index) => (
            <div className="status-step" key={index}>
              <div className={step.completed ? "step-icon completed" : "step-icon"}>
                {step.completed ? <CheckCircle size={22} /> : <Clock size={22} />}
              </div>

              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <Link to="/dashboard" className="status-back-btn">
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}

export default ApplicationStatus
