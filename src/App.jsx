import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Loader from './components/Loader.jsx'
import Navbar from './components/Navbar.jsx'
import Modal from './components/Modal.jsx'
import { Footer } from './components/Sections.jsx'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import PortfolioPage from './pages/PortfolioPage.jsx'
import InternshipPage from './pages/InternshipPage.jsx'
import AwardsPage from './pages/AwardsPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import ChatBot from './components/ChatBot.jsx'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [selectedProject, setProject] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    window.dreamonixNavigate = (id) => {
      const path = id === 'hero' ? '/' : `/${id}`
      navigate(path)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    return () => {
      delete window.dreamonixNavigate
    }
  }, [navigate])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  const handleLoaderComplete = useCallback(() => setLoaded(true), [])
  const handleProjectClick = useCallback(p => setProject(p), [])
  const handleModalClose = useCallback(() => setProject(null), [])

  return (
    <>
      <Loader onComplete={handleLoaderComplete} />

      {loaded && (
        <>
          <Navbar />

          <main className="relative min-h-[90vh]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
              >
                <Routes>
                  <Route path="/" element={<HomePage onProjectClick={handleProjectClick} />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/portfolio" element={<PortfolioPage onProjectClick={handleProjectClick} />} />
                  <Route path="/internship" element={<InternshipPage />} />
                  <Route path="/awards" element={<AwardsPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer />
          <Modal project={selectedProject} onClose={handleModalClose} />
          <ChatBot />
        </>
      )}
    </>
  )
}
