import { Link } from 'react-router-dom';
import { ArrowLeft, Languages } from 'lucide-react';
import Button from '../ui/Button.jsx';
import logo from '../../assets/masar-logo.png';
import { useLanguage } from '../../context/LanguageContext.jsx';

export default function AuthHeader() {
  const { t, toggleLanguage, isRTL } = useLanguage();

  return (
    <header className="w-full max-w-[1280px] mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-2">
      <Link to="/home" className="inline-flex items-center gap-2 rounded-lg bg-surface px-3 py-1.5 border border-border shadow-sm">
        <img src={logo} alt="MASAR" className="h-10 w-10 shrink-0 object-contain rounded-md bg-surface-muted p-1" />
        <div className="flex flex-col">
          <span className="text-title-lg text-primary leading-none tracking-wider">{t.brandName}</span>
          <span className="text-label-sm text-secondary">{t.brandTagline}</span>
        </div>
      </Link>
      <div className="flex items-center gap-2">
        <Button to="/login" variant="secondary" className="hidden sm:inline-flex">
          <ArrowLeft size={17} aria-hidden="true" className={'text-accent ' + (isRTL ? 'rotate-180' : '')} />
          {t.headerBackToSignIn}
        </Button>
        <Button onClick={toggleLanguage} variant="secondary" aria-label={isRTL ? 'Switch to English' : 'التبديل إلى العربية'}>
          <Languages size={18} className="text-accent" aria-hidden="true" />
          {t.toggleLabel}
        </Button>
      </div>
    </header>
  );
}
