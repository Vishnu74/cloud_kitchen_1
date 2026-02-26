import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SocialSidebar from './components/SocialSidebar'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Menu from './pages/Menu'
import Outlets from './pages/Outlets'
import OutletsGallery from './pages/OutletsGallery'
import CelebritiesGallery from './pages/CelebritiesGallery'
import ContactUs from './pages/ContactUs'
import Career from './pages/Career'
import MediaCoverage from './pages/MediaCoverage'
import CustomerFeedback from './pages/CustomerFeedback'
import Investors from './pages/Investors'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsAndConditions from './pages/TermsAndConditions'
import NutritionalInfo from './pages/NutritionalInfo'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      {/* <SocialSidebar /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        {/* <Route path="/menu" element={<Menu />} />
        <Route path="/outlets" element={<Outlets />} />
        <Route path="/gallery/outlets" element={<OutletsGallery />} />
        <Route path="/gallery/celebrities" element={<CelebritiesGallery />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/career" element={<Career />} />
        <Route path="/media-coverage" element={<MediaCoverage />} />
        <Route path="/customer-feedback" element={<CustomerFeedback />} />
        <Route path="/investors" element={<Investors />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/nutritional-info" element={<NutritionalInfo />} /> */}
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
