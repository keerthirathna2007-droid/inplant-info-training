import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import StudentLogin from "./pages/Studentlogin";
import StudentSignup from "./pages/Studentsignup";
import CompanyLogin from "./pages/Companylogin";
import CompanySignup from "./pages/Companysignup";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/student-login" element={<StudentLogin />} />
      <Route path="/student-signup" element={<StudentSignup />} />
      <Route path="/company-login" element={<CompanyLogin />} />
      <Route path="/company-signup" element={<CompanySignup />} />
    </Routes>
  );
}

export default App;