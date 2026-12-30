
import { Link } from "react-router-dom"
import { GraduationCap } from "lucide-react"

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <GraduationCap size={30} />
        <span>EduPortal</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="#about">About</a>
        <a href="#courses">Courses</a>
      </div>

      <div className="nav-buttons">
        <Link to="/login" className="login-btn">
          Login
        </Link>

        <Link to="/register" className="register-btn">
          Register
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
