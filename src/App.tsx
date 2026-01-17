import Hero from './components/Hero'
import Services from './components/Services'
import FeaturedWork from './components/FeaturedWork'
import Process from './components/Process'
import About from './components/About'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary-accent focus:text-background focus:rounded-sm focus:outline-none focus:ring-2 focus:ring-primary-accent"
      >
        Skip to main content
      </a>
      <main id="main-content" className="min-h-screen">
        <Hero />
        <Services />
        <FeaturedWork />
        <Process />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

export default App
