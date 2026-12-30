
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Courses from "./components/Courses"
import HowToApply from "./components/HowToApply"
import Footer from "./components/Footer"

import Register from "./pages/Register"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Application from "./pages/Application"
import AcademicDetails from "./pages/AcademicDetails"
import CourseSelection from "./pages/CourseSelection"
import DocumentUpload from "./pages/DocumentUpload"
import ApplicationStatus from "./pages/ApplicationStatus"
import AdminApproval from "./pages/AdminApproval"
import "./App.css"

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Courses />
      <HowToApply />
      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/application" element={<Application />} />
        <Route path="/academic-details" element={<AcademicDetails />} />
        <Route path="/course-selection" element={<CourseSelection />} />
        <Route path="/document-upload" element={<DocumentUpload />} />
        <Route path="/application-status" element={<ApplicationStatus />} />
        <Route path="/admin-approval" element={<AdminApproval />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App
