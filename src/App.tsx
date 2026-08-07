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

function App() {
  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      <Header />
      <main className="max-w-[1280px] mx-auto w-full flex flex-col px-6 pb-12 max-[430px]:px-4 max-[430px]:pb-8">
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
        <div className="flex flex-col gap-6 pt-16 max-[900px]:pt-10 min-[1024px]:flex-row min-[1024px]:flex-wrap">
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
