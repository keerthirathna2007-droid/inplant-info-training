import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>InPlant Info Training</h2>

        <ul className="nav-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/">About</Link></li>
          <li><Link to="/">Trainings</Link></li>
          <li><Link to="/">Contact</Link></li>

          <li>
            <Link to="/student-login">
              <button className="login-btn">Login</button>
            </Link>
          </li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="left">
          <h1>Find the Best InPlant Training</h1>

          <p>
            Discover opportunities from leading companies,
            improve your skills and build your career.
          </p>

          <Link to="/student-login">
            <button className="student-btn">Student Login</button>
          </Link>

          <Link to="/company-login">
            <button className="company-btn">Company Login</button>
          </Link>
        </div>

        <div className="right">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800"
            alt="Students"
          />
        </div>
      </section>
    </div>
  );
}

export default Home;