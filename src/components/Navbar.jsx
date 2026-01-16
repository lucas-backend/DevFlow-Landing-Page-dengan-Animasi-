/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion'
import { Sun, Moon, Zap } from 'lucide-react'
import { useDarkMode } from '../hooks/useDarkMode'

export default function Navbar() {
  const [theme, setTheme] = useDarkMode()

  // Fungsi untuk menangani scroll halus saat menu diklik
  const handleScroll = (e, targetId) => {
    e.preventDefault()
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo - Scroll ke paling atas saat diklik */}
        <div 
          className="flex items-center gap-2 font-bold text-xl text-blue-600 dark:text-blue-400 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <Zap size={24} />
          <span>DevFlow</span>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {/* Link Navigasi dengan ID target */}
            <a 
              href="#produk" 
              onClick={(e) => handleScroll(e, 'produk')}
              className="hover:text-blue-600 transition-colors"
            >
              Produk
            </a>
            <a 
              href="#harga" 
              onClick={(e) => handleScroll(e, 'harga')}
              className="hover:text-blue-600 transition-colors"
            >
              Harga
            </a>
            <a 
              href="#tentang" 
              onClick={(e) => handleScroll(e, 'tentang')}
              className="hover:text-blue-600 transition-colors"
            >
              Tentang
            </a>
          </div>
          
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-yellow-400 transition-transform active:scale-90"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  )
}