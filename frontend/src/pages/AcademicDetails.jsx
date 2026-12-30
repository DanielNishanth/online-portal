
import { useState } from "react"
import { Link } from "react-router-dom"

function AcademicDetails() {
  const [details, setDetails] = useState({
    tenthSchool: "",
    tenthBoard: "",
    tenthYear: "",
    tenthMarks: "",
    twelfthSchool: "",
    twelfthBoard: "",
    twelfthYear: "",
    twelfthMarks: ""
  })

  const handleChange = (e) => {
    setDetails({
      ...details,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Academic Details:", details)
    alert("Academic details saved successfully!")
  }

  return (
    <div className="academic-page">
      <div className="academic-container">
        <h1>Academic Details</h1>
        <p>Enter your previous academic information.</p>

        <form onSubmit={handleSubmit}>
          <h2>10th Standard Details</h2>

          <div className="academic-grid">
            <input name="tenthSchool" placeholder="School Name" required onChange={handleChange} />
            <input name="tenthBoard" placeholder="Education Board" required onChange={handleChange} />
            <input name="tenthYear" type="number" placeholder="Passing Year" required onChange={handleChange} />
            <input name="tenthMarks" type="number" placeholder="Percentage" required onChange={handleChange} />
          </div>

          <h2>12th Standard Details</h2>

          <div className="academic-grid">
            <input name="twelfthSchool" placeholder="School Name" required onChange={handleChange} />
            <input name="twelfthBoard" placeholder="Education Board" required onChange={handleChange} />
            <input name="twelfthYear" type="number" placeholder="Passing Year" required onChange={handleChange} />
            <input name="twelfthMarks" type="number" placeholder="Percentage" required onChange={handleChange} />
          </div>

          <button type="submit">Save and Continue</button>
        </form>

        <Link to="/application">Back to Application</Link>
      </div>
    </div>
  )
}

export default AcademicDetails
