import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import NavBar from './components/navBar'
import Hero from './components/hero'
import Dining from './components/dining'
import Finest from './components/finest'
import Popular from './components/popular'
import Download from './components/download'
import FAQ from './components/faq'
import Contact from './components/contact'
import About from './components/about'
import Login from './components/login'
import SignUp from './components/signUp'
import Footer from './components/footer'
import RestaurantSearch from './components/resturantSearch'

const HomePage = () => (
  <div>
    <NavBar />
    <Hero />

    <Dining />
    <Finest />
    <Popular />
    <Download />
    <Footer />
  </div>
)

const FAQPage = () => (
  <div>
    <NavBar />
    <FAQ />
    <Footer />
  </div>
)

const ContactPage = () => (
  <div>
    <NavBar />
    <Contact />
    <Footer />
  </div>
)

const AboutPage = () => (
  <div>
    <NavBar />
    <About />
    <Footer />
  </div>
)

const LoginPage = () => (
  <div>
    <NavBar />
    <Login />
  </div>
)

const SignUpPage = () => (
  <div>
    <NavBar />
    <SignUp />
  </div>
)

const SearchPage = () => (
  <div>
    <NavBar />
    <RestaurantSearch />
    <Footer />
  </div>
)

const App = () => {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }, [location.pathname, reduceMotion])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/search" element={<SearchPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  )
}

export default App
