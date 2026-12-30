
import { Link } from "react-router-dom"
import { GraduationCap } from "lucide-react"

function Login() {
  return (
    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-heading">
          <GraduationCap size={40} />

          <h2>Welcome Back!</h2>

          <p>Login to your admission portal</p>
        </div>

        <form className="auth-form">

          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#forgot-password">
              Forgot Password?
            </a>
          </div>

          <button type="submit" className="auth-submit">
            Login
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>

      </div>

    </div>
  )
}

export default Login
