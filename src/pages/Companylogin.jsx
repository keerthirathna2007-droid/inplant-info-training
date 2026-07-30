function CompanyLogin() {
  return (
    <div className="login-container">
      <div className="login-box">

        <h1>Company Login</h1>
        <p>Login to manage your InPlant Training programs</p>

        <input
          type="email"
          placeholder="Enter Company Email"
        />

        <input
          type="password"
          placeholder="Enter Password"
        />

        <button>Login</button>

        <p>
          Don't have an account? <a href="/company-signup">Sign Up</a>
        </p>

      </div>
    </div>
  );
}

export default CompanyLogin;