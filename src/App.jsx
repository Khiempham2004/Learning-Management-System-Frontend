import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import Navbar from "./components/Navbar.jsx";
import Index from "./pages/Index.jsx";
import Footer from "./components/Footer.jsx";
import SignIn from "./pages/SignIn.jsx";
import SignUp from "./pages/SignUp.jsx";
import About from "./pages/About.jsx";
import Course from "./pages/Course.jsx";
import Blog from "./pages/Blog.jsx";
import Contact from "./pages/Contact.jsx";
import Schedule from "./pages/Schedule.jsx";
import Enrollment from "./pages/Enrollment.jsx";
import Student from "./pages/Student.jsx";
import AdminDashboard from "./pages/DashBoard/AdminDashboard.jsx";

const App = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <>
      <div className={isHome ? "home-page" : ""}>
        <Navbar />
        <Routes>
          {/* Client */}
          <Route path="/" element={<Index />} />
          <Route path="/courses" element={<Course />} />
          <Route path="/admin" element={<AdminDashboard />} />
          
          <Route
            path="/student"
            element={
              // <ProtectedRoute>
              <Student />
              /* </ProtectedRoute> */
            }
          />

          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/About" element={<About />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/enrollment" element={<Enrollment />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
};

export default App;
