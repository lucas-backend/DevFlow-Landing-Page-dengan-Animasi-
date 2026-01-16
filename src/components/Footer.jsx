export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          © 2026 DevFlow. Dibuat dengan React dan Tailwind 4.
        </p>
        <div className="flex gap-6 text-sm text-slate-500 dark:text-slate-400">
          <a href="#" className="hover:text-blue-500">
            Github
          </a>
          <a href="#" className="hover:text-blue-500">
            LinkedIn
          </a>
          <a href="#" className="hover:text-blue-500">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
