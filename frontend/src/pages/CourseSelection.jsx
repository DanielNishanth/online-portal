
import { useState } from "react"
import { Link } from "react-router-dom"

function CourseSelection() {
  const [course, setCourse] = useState("")
  const [studyMode, setStudyMode] = useState("Regular")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!course) {
      alert("Please select a course")
      return
    }

    console.log({ course, studyMode })
    alert("Course selected successfully!")
  }

  return (
    <div className="course-selection-page">
      <div className="course-selection-container">
        <h1>Course Selection</h1>
        <p>Select the course you want to apply for.</p>

        <form onSubmit={handleSubmit}>
          <label>Select Your Course</label>

          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          >
            <option value="">Choose a course</option>
            <option value="B.Tech Computer Science">B.Tech Computer Science</option>
            <option value="B.Tech Information Technology">B.Tech Information Technology</option>
            <option value="BBA">Bachelor of Business Administration</option>
            <option value="B.Com">Bachelor of Commerce</option>
            <option value="B.Sc Computer Science">B.Sc Computer Science</option>
            <option value="BCA">Bachelor of Computer Applications</option>
          </select>

          <label>Study Mode</label>

          <select
            value={studyMode}
            onChange={(e) => setStudyMode(e.target.value)}
          >
            <option value="Regular">Regular</option>
            <option value="Distance">Distance Education</option>
          </select>

          <button type="submit">Save and Continue</button>
        </form>

        <Link to="/academic-details">Back to Academic Details</Link>
      </div>
    </div>
  )
}

export default CourseSelection
