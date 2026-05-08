import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="py-8 px-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-slate-500 dark:text-slate-500 text-sm">
          © {new Date().getFullYear()} Zakarya AANNI — {t('footer.rights')}
        </p>
        <p className="text-slate-400 dark:text-slate-600 text-sm flex items-center gap-1.5">
          {t('footer.made_with')}
          <span className="text-red-400">♥</span>
          React + Vite + Tailwind
        </p>
      </div>
    </footer>
  )
}
