import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MailCheck } from 'lucide-react';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import EmailField from '../../components/ui/EmailField.jsx';
import securityIllustration from '../../assets/account-security.png';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { validateEmail } from '../../lib/validation.js';
import { requestPasswordReset } from '../../services/authService.js';

export default function ForgotPassword() {
  const { t, isRTL } = useLanguage();
  const [email, setEmail] = useState('');
  const [errorKey, setErrorKey] = useState(null);
  const [status, setStatus] = useState('idle');
  const [demo, setDemo] = useState(false);
  const inputRef = useRef(null);
  const successRef = useRef(null);

  useEffect(() => {
    document.title = isRTL ? 'مسار — استعادة كلمة المرور' : 'Forgot Password — MASAR';
  }, [isRTL]);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const validationError = validateEmail(email);
    setErrorKey(validationError);

    if (validationError) {
      inputRef.current?.focus();
      return;
    }

    setStatus('sending');
    try {
      const result = await requestPasswordReset(email.trim());
      setDemo(result.demo);
      setStatus('success');
    } catch {
      setStatus('idle');
      setErrorKey('serviceError');
    }
  }

  if (status === 'success') {
    return (
      <section className="w-full max-w-lg" aria-labelledby="success-title">
        <Card className="items-center text-center border-accent-border">
          <div className="w-16 h-16 rounded-full bg-accent-soft border border-accent-border flex items-center justify-center">
            <MailCheck size={32} aria-hidden="true" className="text-accent" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 ref={successRef} tabIndex={-1} id="success-title" className="text-headline-md md:text-headline-lg text-primary">{t.successTitle}</h1>
            <p className="text-body-md text-muted">{t.successMessage}</p>
            {demo && <p className="mt-2 text-label-sm text-accent" role="status">{t.demoNotice}</p>}
          </div>
          <Button to="/login" className="w-full">
            <ArrowLeft size={18} className={isRTL ? 'rotate-180' : ''} aria-hidden="true" />
            {t.headerBackToSignIn}
          </Button>
        </Card>
      </section>
    );
  }

  return (
    <section className="w-full max-w-lg" aria-labelledby="recovery-title">
      <Card>
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-24 h-24 rounded-xl bg-background border border-accent-border p-1.5 shadow-sm overflow-hidden">
            <img src={securityIllustration} alt="" className="w-full h-full object-cover rounded-lg" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 id="recovery-title" className="text-headline-md md:text-headline-lg text-primary text-balance">{t.formTitle}</h1>
            <p className="text-body-md text-muted text-pretty">{t.formSubtitle}</p>
          </div>
        </div>

        <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
          <EmailField
            id="recovery-email"
            inputRef={inputRef}
            label={t.emailLabel}
            placeholder={t.emailPlaceholder}
            value={email}
            onChange={(event) => { setEmail(event.target.value); setErrorKey(null); }}
            error={errorKey && errorKey !== 'serviceError' ? t[errorKey] : null}
          />
          {errorKey === 'serviceError' && <p className="text-label-sm text-danger" role="alert">{t.serviceError}</p>}
          <Button type="submit" disabled={status === 'sending'} className="w-full mt-1">
            {status === 'sending' ? t.sending : t.sendResetBtn}
            <ArrowRight size={18} className={isRTL ? 'rotate-180' : ''} aria-hidden="true" />
          </Button>
        </form>

        <div className="pt-2 border-t border-border text-center">
          <span className="text-body-md text-muted">{t.rememberPrompt}</span>
          <Link to="/login" className="ms-1 text-label-lg text-accent hover:underline">{t.signInLink}</Link>
        </div>
      </Card>
    </section>
  );
}
