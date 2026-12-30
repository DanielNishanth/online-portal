
import { useState } from "react"

function AdminApproval() {
  const [applications, setApplications] = useState([
    {
      id: "APP2027001",
      name: "Arun Kumar",
      email: "arun@gmail.com",
      course: "B.Tech Computer Science",
      status: "Pending"
    },
    {
      id: "APP2027002",
      name: "Priya",
      email: "priya@gmail.com",
      course: "BBA",
      status: "Pending"
    },
    {
      id: "APP2027003",
      name: "Rahul",
      email: "rahul@gmail.com",
      course: "B.Com",
      status: "Pending"
    }
  ])

  const updateStatus = (id, newStatus) => {
    setApplications((previous) =>
      previous.map((application) =>
        application.id === id
          ? { ...application, status: newStatus }
          : application
      )
    )
  }

  return (
    <div className="admin-page">
      <div className="admin-container">
        <h1>Admin Dashboard</h1>
        <p>Review and manage student admission applications.</p>

        <div className="admin-summary">
          <div>
            <h2>{applications.length}</h2>
            <p>Total Applications</p>
          </div>

          <div>
            <h2>{applications.filter(app => app.status === "Pending").length}</h2>
            <p>Pending</p>
          </div>

          <div>
            <h2>{applications.filter(app => app.status === "Approved").length}</h2>
            <p>Approved</p>
          </div>

          <div>
            <h2>{applications.filter(app => app.status === "Rejected").length}</h2>
            <p>Rejected</p>
          </div>
        </div>

        <h2 className="admin-list-heading">Student Applications</h2>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Application ID</th>
                <th>Student</th>
                <th>Course</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((app) => (
                <tr key={app.id}>
                  <td>{app.id}</td>
                  <td>
                    <strong>{app.name}</strong>
                    <small>{app.email}</small>
                  </td>
                  <td>{app.course}</td>
                  <td>
                    <span className={`admin-status ${app.status.toLowerCase()}`}>
                      {app.status}
                    </span>
                  </td>
                  <td>
                    {app.status === "Pending" ? (
                      <div className="admin-actions">
                        <button
                          className="approve-btn"
                          onClick={() => updateStatus(app.id, "Approved")}
                        >
                          Approve
                        </button>

                        <button
                          className="reject-btn"
                          onClick={() => updateStatus(app.id, "Rejected")}
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span>Completed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminApproval
