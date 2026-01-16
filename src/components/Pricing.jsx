import { Check } from 'lucide-react'

const plans = [
  {
    name: "Gratis",
    price: "0",
    features: ["Akses Dasar", "1 Proyek", "Komunitas Support"]
  },
  {
    name: "Pro",
    price: "199rb",
    features: ["Semua Akses", "Unlimited Proyek", "Email Support", "Custom Domain"],
    highlight: true
  }
]

export default function Pricing() {
  return (
    <section id="harga" className="py-24 px-6 bg-slate-50 dark:bg-slate-800/50 transition-colors duration-500">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Pilih Paket Anda</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-4">Transparan tanpa biaya tersembunyi.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`p-10 rounded-3xl border ${plan.highlight ? 'border-blue-500 ring-2 ring-blue-500/20 bg-white dark:bg-slate-900' : 'border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50'}`}
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{plan.name}</h3>
              <div className="my-6">
                <span className="text-4xl font-black text-slate-900 dark:text-white">Rp {plan.price}</span>
                <span className="text-slate-500">/bulan</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                    <Check size={18} className="text-blue-500" /> {feat}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.highlight ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-300'}`}>
                Pilih Paket
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}