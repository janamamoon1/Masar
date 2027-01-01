import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext.jsx';

export default function AuthFooter() {
  const { t } = useLanguage();
  return (
    <footer className="w-full max-w-[1280px] mx-auto px-4 md:px-8 py-4 flex flex-wrap items-center justify-between gap-2 text-muted text-label-sm">
      <span>{t.footerCopy}</span>
      <nav aria-label={t.privacyLink + ' / ' + t.helpLink} className="flex gap-4">
        <Link to="/privacy" className="hover:text-accent">{t.privacyLink}</Link>
        <Link to="/about#contact" className="hover:text-accent">{t.helpLink}</Link>
      </nav>
    </footer>
  );
}
