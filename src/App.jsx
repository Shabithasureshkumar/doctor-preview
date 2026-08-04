import React from 'react'
import Header from './components/Header/Header.jsx'
import DoctorProfile from './components/DoctorProfile/DoctorProfile.jsx'
import About from './components/About/About.jsx'
import Specializations from './components/Specializations/Specializations.jsx'
import Education from './components/Education/Education.jsx'
import Experience from './components/Experience/Experience.jsx'
import Conditions from './components/Conditions/Conditions.jsx'
import Services from './components/Services/Services.jsx'
import Reviews from './components/Reviews/Reviews.jsx'
import Availability from './components/Availability/Availability.jsx'
import Consultation from './components/Consultation/Consultation.jsx'
import Clinic from './components/Clinic/Clinic.jsx'
import Insurance from './components/Insurance/Insurance.jsx'
import FAQ from './components/FAQ/FAQ.jsx'
import Footer from './components/Footer/Footer.jsx'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <DoctorProfile />
        <About />
        <Specializations />
        <Education />
        <Experience />
        <Conditions />
        <Services />
        <Reviews />
        <Availability />
        <Consultation />
        <div className="clinic-insurance-row">
          <Clinic />
          <Insurance />
        </div>
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default App
