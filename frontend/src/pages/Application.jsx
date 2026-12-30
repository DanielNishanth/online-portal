
function Application() {
  return (
    <div className="application-page">

      <div className="application-container">

        <div className="application-heading">
          <h1>Admission Application</h1>
          <p>Fill in your personal information correctly.</p>
        </div>

        <form className="application-form">

          <h3>Personal Information</h3>

          <div className="application-grid">

            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter full name" required />
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" required />
            </div>

            <div className="form-group">
              <label>Gender</label>
              <select required>
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" placeholder="Enter phone number" required />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="Enter email" required />
            </div>

            <div className="form-group">
              <label>Nationality</label>
              <input type="text" placeholder="Enter nationality" required />
            </div>

          </div>

          <h3 className="address-heading">Address Information</h3>

          <div className="form-group">
            <label>Address</label>
            <textarea
              placeholder="Enter your complete address"
              rows="4"
              required
            />
          </div>

          <div className="application-grid">

            <div className="form-group">
              <label>City</label>
              <input type="text" placeholder="Enter city" required />
            </div>

            <div className="form-group">
              <label>State</label>
              <input type="text" placeholder="Enter state" required />
            </div>

            <div className="form-group">
              <label>Postal Code</label>
              <input type="text" placeholder="Enter postal code" required />
            </div>

          </div>

          <button type="submit" className="auth-submit">
            Save and Continue
          </button>

        </form>

      </div>

    </div>
  )
}

export default Application
