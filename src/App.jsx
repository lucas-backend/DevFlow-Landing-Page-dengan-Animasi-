import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Products from './components/Products'
import Pricing from './components/Pricing'
import About from './components/About'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-500">
      {/* Navigasi tetap di atas */}
      <Navbar />
      
      {/* Konten Utama */}
      <main>
        <Hero />
        <Features />
        <Products />
        <Pricing />
        <About />
      </main>
      
      <Footer />
    </div>
  )
}

export default App