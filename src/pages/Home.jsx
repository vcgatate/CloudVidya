import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* Hero Section: Full Width */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to CloudVidya Academy</h1>
          <p>
            AWS • DevOps • Java • Python • DSA <br />
            Get trained by industry experts & become job-ready
          </p>
          <Link to="/contact" className="cta-button">Book Free Demo</Link>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="page-section">
        <div className="section-inner">
          <h2>Job-Oriented IT Training with Real-Time Projects</h2>
          <p>
            We provide industry-oriented training to help you become job-ready.
            Learn web development, cloud computing, DevOps, programming, and more
            through hands-on projects and expert guidance.
          </p>
        </div>
      </section>
    </>
  );
}

export default Home;
