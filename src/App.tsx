import useSmoothScroll from './hooks/useSmoothScroll'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import OurFocus from './components/OurFocus'
import ForAITeams from './components/ForAITeams'
import AboutUs from './components/AboutUs'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  useSmoothScroll()

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="pageTransition">
        <Hero />
        <OurFocus />
        <ForAITeams />
        <AboutUs />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
