
import { useState } from "react"
import { Link } from "react-router-dom"

function DocumentUpload() {
  const [documents, setDocuments] = useState({
    tenthMarksheet: null,
    twelfthMarksheet: null,
    transferCertificate: null,
    photo: null,
    idProof: null
  })

  const handleChange = (e) => {
    setDocuments({
      ...documents,
      [e.target.name]: e.target.files[0]
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const missing = Object.values(documents).some(file => !file)

    if (missing) {
      alert("Please upload all required documents.")
      return
    }

    console.log("Selected documents:", documents)
    alert("Documents selected successfully!")
  }

  const fields = [
    { name: "tenthMarksheet", label: "10th Marksheet" },
    { name: "twelfthMarksheet", label: "12th Marksheet" },
    { name: "transferCertificate", label: "Transfer Certificate" },
    { name: "photo", label: "Passport Size Photo" },
    { name: "idProof", label: "ID Proof" }
  ]

  return (
    <div className="document-page">
      <div className="document-container">
        <h1>Upload Documents</h1>
        <p>Upload the required documents for your admission.</p>

        <form onSubmit={handleSubmit}>
          {fields.map((field) => (
            <div className="document-field" key={field.name}>
              <label>{field.label}</label>

              <input
                type="file"
                name={field.name}
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleChange}
                required
              />

              {documents[field.name] && (
                <small>{documents[field.name].name}</small>
              )}
            </div>
          ))}

          <button type="submit">Save and Continue</button>
        </form>

        <Link to="/course-selection">Back to Course Selection</Link>
      </div>
    </div>
  )
}

export default DocumentUpload
