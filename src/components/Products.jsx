/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion'

const products = [
  {
    name: "Dashboard Analytics",
    desc: "Pantau data secara real-time dengan grafik interaktif.",
    image: "https://img.freepik.com/free-vector/user-panel-template-infographic-dashboard_23-2148378206.jpg"
  },
  {
    name: "Cloud Storage",
    desc: "Simpan semua aset digital anda dengan keamanan tingkat tinggi.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80"
  }
]

export default function Products() {
  return (
    <section id="produk" className="py-24 px-6 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center">Produk Unggulan</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {products.map((item, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="group overflow-hidden rounded-3xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            >
              <img src={item.image} alt={item.name} className="w-full h-64 object-cover transition-transform group-hover:scale-105" />
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{item.name}</h3>
                <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}