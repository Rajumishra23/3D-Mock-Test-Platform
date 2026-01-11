import React from 'react'
import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import WhyChoose from './components/WhyChoose.jsx'
import ReadyToExcel from './components/ReadyToExcel.jsx'
import Footer from './components/Footer.jsx'
import Testimonial from './components/Testimonial.jsx'
import Countdown from './components/Countdown.jsx'
import Ranker from './components/Ranker.jsx'

const App = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <WhyChoose />
      <ReadyToExcel />
      <Countdown/>
      <Ranker/>
      <Testimonial/>
      <Footer/>
      
    
    </div>
  )
}

export default App
