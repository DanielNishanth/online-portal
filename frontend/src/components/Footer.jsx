
import { GraduationCap, Mail, Phone, MapPin } from "lucide-react"

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <div className="footer-logo">
            <GraduationCap size={28} />
            <h2>EduPortal</h2>
          </div>

          <p>
            Your journey towards a successful future
            starts here. Apply online and achieve your dreams.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="#about">About</a>
          <a href="#courses">Courses</a>
          <a href="#admission">Admission</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p><Mail size={16} /> info@eduportal.com</p>
          <p><Phone size={16} /> +91 98765 43210</p>
          <p><MapPin size={16} /> India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 EduPortal. All Rights Reserved.</p>
      </div>

    </footer>
  )
}

export default Footer
