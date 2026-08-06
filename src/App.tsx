import Header from './components/Header/Header.tsx'
import DoctorProfile from './components/DoctorProfile/DoctorProfile.tsx'
import About from './components/About/About.tsx'
import Specializations from './components/Specializations/Specializations.tsx'
import Education from './components/Education/Education.tsx'
import Experience from './components/Experience/Experience.tsx'
import Conditions from './components/Conditions/Conditions.tsx'
import Services from './components/Services/Services.tsx'
import Reviews from './components/Reviews/Reviews.tsx'
import Availability from './components/Availability/Availability.tsx'
import Consultation from './components/Consultation/Consultation.tsx'
import Clinic from './components/Clinic/Clinic.tsx'
import Insurance from './components/Insurance/Insurance.tsx'
import FAQ from './components/FAQ/FAQ.tsx'
import Footer from './components/Footer/Footer.tsx'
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
