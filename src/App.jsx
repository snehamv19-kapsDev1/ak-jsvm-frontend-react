import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/header/Header.jsx";
import Footer from "./components/footer/Footer";

// import Login from "./components/user-manager/Login.jsx";
// import Register from "./c omponents/user-manager/Register.jsx";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./components/homePage/HomePage.jsx";
import AboutUs from "./components/about-us/AboutUs.jsx";
import Events from "./components/events/Events.jsx";
import Donations from "./components/donations/Donations.jsx";
import BoardMembers from "./components/board-members/BoardMembers.jsx";
import Careers from "./components/careers/Careers.jsx";
import ContactUs from "./components/contact-us/ContactUs.jsx";

import AarogyaKendraHomePage from "./components/aarogyakendra/AarogyaKendraHomePage";
import Appointment from "./components/aarogyakendra/appointment/Appointment.jsx";
import Departments from "./components/departments/Departments.jsx";
import ReadMoreDepartments from "./components/departments/ReadMoreDepartments.jsx";

import ProfilePage from "./components/profilePage/ProfilePage.jsx";
import Doctors from "./components/aarogyakendra/doctors/Doctors.jsx";
import HealthEducation from "./components/aarogyakendra/healthEducation/HealthEducation.jsx";
import NiwaraHomePage from "./components/niwara/NiwaraHomePage.jsx";

import { AuthProvider } from './components/auth/AuthContext.jsx';
import UserDashboard from "./components/homePage/UserDashboard.jsx";
import ProtectedRoute from "./components/auth/ProtectedRoute.jsx";  
import Login from "./components/auth/Login.jsx";
import SignUp from "./components/auth/Register.jsx";
import ConfirmSignUp from "./components/auth/ConfirmSignUp.jsx";
import ForgotPassword from "./components/auth/ForgotPassword.jsx";
import ResetPassword from "./components/auth/ResetPassword.jsx";
import VerifyOtp from "./components/auth/VerifyOTP.jsx";

const App = () => {
  return (
    <AuthProvider>
      <div className="app-wrapper">
        <Router>
            {/*<>*/}
            <Header />
            <div className="page-content">

            {/*<div className="content">*/}
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/confirm-signup" element={<ConfirmSignUp />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/verify-otp" element={<VerifyOtp />} />

              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/events" element={<Events />} />
              <Route path="/donations" element={<Donations />} />
              <Route path="/board-members" element={<BoardMembers />} />
              <Route path="/profile/:name" element={<ProfilePage />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<SignUp />} />
              <Route path="/aarogyakendra" element={<AarogyaKendraHomePage />} />
              <Route path="/departments" element={<Departments />} />
              <Route path="/readmoredepartments" element={<ReadMoreDepartments />} />
              <Route path="/appointment" element={<Appointment />} />
              <Route path="/findadoctor" element={<Doctors />} />
              <Route path="/healthEducation" element={<HealthEducation />} />
              <Route path="/niwara" element={<NiwaraHomePage />} />

              <Route
                path="/userDashboard"
                element={
                  <ProtectedRoute>
                    <UserDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Default Route */}
              <Route path="*" element={<Login />} />
            </Routes>

          </div>
          <Footer />
          <ToastContainer position="top-center" />
        </Router>
      </div>
    </AuthProvider>
  );
};

export default App;