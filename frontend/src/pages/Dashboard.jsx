
import { Link } from "react-router-dom"
import {
  FileText,
  Clock,
  CheckCircle,
  BookOpen,
  ArrowRight,
  GraduationCap,
  Upload
} from "lucide-react"

function Dashboard() {
  return (
    <div className="dashboard">

      <div className="dashboard-heading">
        <div>
          <h1>Welcome, Student!</h1>
          <p>Manage your admission application here.</p>
        </div>

        <Link to="/application" className="dashboard-btn">
          Start Application <ArrowRight size={17} />
        </Link>
      </div>

      <div className="dashboard-cards">

        <Link to="/application" className="dashboard-card">
          <FileText size={28} />
          <h3>Application</h3>
          <p>Not Submitted</p>
        </Link>

        <Link to="/application-status" className="dashboard-card">
          <Clock size={28} />
          <h3>Application Status</h3>
          <p>Pending</p>
        </Link>

        <Link to="/course-selection" className="dashboard-card">
          <BookOpen size={28} />
          <h3>Selected Course</h3>
          <p>Not Selected</p>
        </Link>

      </div>

      <div className="dashboard-section">

        <h2>Admission Progress</h2>

        <Link to="/application" className="progress-item">
          <CheckCircle size={20} />
          <span>Personal Details</span>
          <strong>Start <ArrowRight size={15} /></strong>
        </Link>

        <Link to="/academic-details" className="progress-item">
          <GraduationCap size={20} />
          <span>Academic Details</span>
          <strong>Start <ArrowRight size={15} /></strong>
        </Link>

        <Link to="/course-selection" className="progress-item">
          <BookOpen size={20} />
          <span>Course Selection</span>
          <strong>Start <ArrowRight size={15} /></strong>
        </Link>

        <Link to="/document-upload" className="progress-item">
          <Upload size={20} />
          <span>Document Upload</span>
          <strong>Start <ArrowRight size={15} /></strong>
        </Link>

        <Link to="/application-status" className="progress-item">
          <Clock size={20} />
          <span>Application Status</span>
          <strong>View <ArrowRight size={15} /></strong>
        </Link>

      </div>

    </div>
  )
}

export default Dashboard
