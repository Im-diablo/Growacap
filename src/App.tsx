import { useState, useEffect, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import OurFocus from './components/OurFocus'
import ForAITeams from './components/ForAITeams'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AboutUs, { type PageView } from './components/AboutUs'

function getInitialPage(): PageView {
  return window.location.hash === '#about' ? 'about' : 'home'
}

function App() {
  const [currentPage, setCurrentPage] = useState<PageView>(getInitialPage)

  // Keep browser Back/Forward in sync with #about vs home sections
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#about') {
        setCurrentPage('about')
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        setCurrentPage('home')
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const handleNavigate = useCallback((page: PageView, sectionId?: string) => {
    if (page === 'about') {
      setCurrentPage('about')
      window.history.pushState(null, '', '#about')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    setCurrentPage('home')
    const targetHash = sectionId ? `#${sectionId}` : '#hero'
    window.history.pushState(null, '', targetHash)

    // Wait one frame if switching from About Us so the home sections are mounted
    window.requestAnimationFrame(() => {
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    })
  }, [])

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main id="main-content" key={currentPage} className="pageTransition">
        {currentPage === 'about' ? (
          <AboutUs onNavigate={handleNavigate} />
        ) : (
          <>
            <Hero />
            <OurFocus />
            <ForAITeams />
            <Contact />
          </>
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
    </>
  )
}

export default App
