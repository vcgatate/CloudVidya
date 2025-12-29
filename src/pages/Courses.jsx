import { Link } from "react-router-dom";
import { FaCloud, FaCogs, FaCode, FaLaptopCode } from "react-icons/fa";

function Courses() {
  return (
    <section className="page-section">
      <div className="section-inner">
        <h2>Our Courses</h2>

        <div className="courses-grid">
          {/* AWS Course */}
          <div className="course-card" id="aws">
            <h3><FaCloud /> AWS Cloud Training</h3>
            <p>Beginner to Advanced | Real-Time Projects</p>
            <ul>
              <li>✔ EC2, S3, IAM, VPC</li>
              <li>✔ DevOps Integration</li>
              <li>✔ Interview Questions</li>
            </ul>
            <Link to="/contact" className="cta-button">Enquire Now</Link>
          </div>

          {/* DevOps Course */}
          <div className="course-card" id="devops">
            <h3><FaCogs /> DevOps Training</h3>
            <p>Linux, Git, Docker, Kubernetes, CI/CD</p>
            <ul>
              <li>✔ Hands-on Labs</li>
              <li>✔ Real-Time Projects</li>
              <li>✔ Resume & Interview Prep</li>
            </ul>
            <Link to="/contact" className="cta-button">Enquire Now</Link>
          </div>

          {/* Java + DSA */}
          <div className="course-card" id="java">
            <h3><FaCode /> Java & DSA Training</h3>
            <p>Programming + Data Structures & Algorithms</p>
            <ul>
              <li>✔ Java Fundamentals</li>
              <li>✔ DSA Concepts</li>
              <li>✔ Interview Preparation</li>
            </ul>
            <Link to="/contact" className="cta-button">Enquire Now</Link>
          </div>

          {/* Python + DSA */}
          <div className="course-card" id="python">
            <h3><FaLaptopCode /> Python & DSA Training</h3>
            <p>Programming + Data Structures & Algorithms</p>
            <ul>
              <li>✔ Python Basics & Advanced</li>
              <li>✔ DSA Concepts</li>
              <li>✔ Real-Time Projects</li>
            </ul>
            <Link to="/contact" className="cta-button">Enquire Now</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Courses;
