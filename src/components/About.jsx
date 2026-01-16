export default function About() {
  return (
    <section id="tentang" className="py-24 px-6 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Tentang DevFlow</h2>
        <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-10">
          Kami adalah tim yang berdedikasi untuk menghadirkan pengalaman web terbaik melalui desain minimalis dan performa yang tak tertandingi. Setiap baris kode yang kami tulis bertujuan untuk mempermudah hidup pengguna anda.
        </p>
        <div className="grid grid-cols-3 gap-8 border-t border-slate-100 dark:border-slate-800 pt-12">
          <div>
            <div className="text-3xl font-bold text-blue-600">10k+</div>
            <div className="text-sm text-slate-500 mt-1">Pengguna Aktif</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600">99.9%</div>
            <div className="text-sm text-slate-500 mt-1">Uptime Server</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600">24/7</div>
            <div className="text-sm text-slate-500 mt-1">Dukungan Teknis</div>
          </div>
        </div>
      </div>
    </section>
  )
}