
import { UserPlus, FileText, Upload, CheckCircle } from "lucide-react"

function HowToApply() {

  const steps = [
    {
      icon: <UserPlus size={30} />,
      title: "Create Account",
      description: "Register with your name, email and password."
    },
    {
      icon: <FileText size={30} />,
      title: "Fill Application",
      description: "Enter your personal and academic information."
    },
    {
      icon: <Upload size={30} />,
      title: "Upload Documents",
      description: "Upload your required admission documents."
    },
    {
      icon: <CheckCircle size={30} />,
      title: "Submit Application",
      description: "Submit your application and track its status."
    }
  ]

  return (
    <section className="how-to-apply">

      <div className="apply-heading">
        <p className="section-tag">ADMISSION PROCESS</p>
        <h2>How to Apply?</h2>
        <p>Follow these simple steps to complete your admission.</p>
      </div>

      <div className="apply-container">
        {steps.map((step, index) => (
          <div className="apply-card" key={index}>

            <div className="apply-icon">
              {step.icon}
            </div>

            <span className="step-number">
              Step 0{index + 1}
            </span>

            <h3>{step.title}</h3>

            <p>{step.description}</p>

          </div>
        ))}
      </div>

    </section>
  )
}

export default HowToApply
