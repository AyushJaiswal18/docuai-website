import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Installation from './components/Installation'
import UsageExamples from './components/UsageExamples'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Installation />
      <UsageExamples />
      <Footer />
    </div>
  )
}

export default App

