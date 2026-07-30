function CompanySignup() {
  return (
    <div className="login-container">
      <div className="login-box">

        <h1>Company Sign Up</h1>
        <p>Register your company for InPlant Training</p>

        <input
          type="text"
          placeholder="Enter Company Name"
        />

        <input
          type="email"
          placeholder="Enter Company Email"
        />

        <input
          type="password"
          placeholder="Create Password"
        />

        <input
          type="password"
          placeholder="Confirm Password"
        />

        <button>Sign Up</button>

        <p>
          Already have an account? <a href="/company-login">Login</a>
        </p>

      </div>
    </div>
  );
}

export default CompanySignup;