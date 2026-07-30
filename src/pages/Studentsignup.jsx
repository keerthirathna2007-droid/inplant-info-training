function StudentSignup() {
  return (
    <div className="login-container">
      <div className="login-box">

        <h1>Student Sign Up</h1>
        <p>Create your InPlant account</p>

        <input
          type="text"
          placeholder="Enter Full Name"
        />

        <input
          type="email"
          placeholder="Enter Email"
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
          Already have an account? <a href="/student-login">Login</a>
        </p>

      </div>
    </div>
  );
}

export default StudentSignup;