
import { Code, BriefcaseBusiness, Calculator, HeartPulse } from "lucide-react"

function Courses() {

  const courses = [
    {
      icon: <Code size={30} />,
      name: "Computer Science",
      duration: "3 - 4 Years",
      description: "Learn programming, software development and modern technologies."
    },
    {
      icon: <BriefcaseBusiness size={30} />,
      name: "Business Administration",
      duration: "3 Years",
      description: "Develop management, business and leadership skills."
    },
    {
      icon: <Calculator size={30} />,
      name: "Commerce",
      duration: "3 Years",
      description: "Explore accounting, finance and business fundamentals."
    },
    {
      icon: <HeartPulse size={30} />,
      name: "Health Sciences",
      duration: "3 - 4 Years",
      description: "Build knowledge in healthcare and medical sciences."
    }
  ]

  return (
    <section className="courses" id="courses">

      <div className="courses-heading">
        <p className="section-tag">OUR PROGRAMS</p>
        <h2>Explore Our Courses</h2>
        <p>Choose the right course to build your future.</p>
      </div>

      <div className="course-container">
        {courses.map((course, index) => (
          <div className="course-card" key={index}>

            <div className="course-icon">
              {course.icon}
            </div>

            <h3>{course.name}</h3>

            <p>{course.description}</p>

            <span>{course.duration}</span>

          </div>
        ))}
      </div>

    </section>
  )
}

export default Courses
