function StudentLogin() {
  return (
    <div className="login-container">
      <div className="login-box">

        <h1>Student Login</h1>
        <p>Login to access your InPlant dashboard</p>

        <input
          type="email"
          placeholder="Enter Email"
        />

        <input
          type="password"
          placeholder="Enter Password"
        />

        <button>Login</button>

        <p>
          Don't have an account? <a href="#">Sign Up</a>
        </p>

      </div>
    </div>
  );
}

export default StudentLogin;