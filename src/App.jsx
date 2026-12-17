import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Experience from './sections/Experience.jsx'
import Projects from './sections/Projects.jsx'
import Services from './sections/Services.jsx'
import Learning from './sections/Learning.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">Skip to content</a>
        <Header />
        <main id="main">
          <Hero /><About /><Skills /><Experience /><Projects /><Services /><Learning /><Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
