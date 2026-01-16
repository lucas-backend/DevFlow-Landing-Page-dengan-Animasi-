/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion'
import { Code2, Smartphone, Cpu } from 'lucide-react'

const features = [
  {
    title: "Performa Cepat",
    desc: "Optimasi otomatis untuk kecepatan maksimal di setiap perangkat.",
    icon: <Cpu className="text-blue-500" size={32} />
  },
  {
    title: "Responsif Total",
    desc: "Tampilan yang menyesuaikan diri dengan sempurna di layar mana pun.",
    icon: <Smartphone className="text-purple-500" size={32} />
  },
  {
    title: "Clean Code",
    desc: "Penulisan kode yang rapi dan mudah untuk dipelihara jangka panjang.",
    icon: <Code2 className="text-emerald-500" size={32} />
  }
]

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Keunggulan Layanan</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-4">Solusi modern untuk kebutuhan digital anda.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="p-8 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:border-blue-500 transition-colors cursor-default"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}