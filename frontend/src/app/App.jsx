import { Suspense } from 'react';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import ScreenErrorBoundary from '../components/stitch/ScreenErrorBoundary.jsx';
import { routes } from './routes.js';
import AuthLayout from '../components/layout/AuthLayout.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

function Loading() {
  const { isRTL } = useLanguage();
  return <main className="min-h-screen grid place-items-center bg-background text-primary" role="status"><span>{isRTL ? 'جارٍ التحميل…' : 'Loading…'}</span></main>;
}
function NotFound() {
  const { isRTL } = useLanguage();
  return <main className="min-h-screen grid place-items-center bg-background px-4"><div className="text-center"><h1 className="text-headline-lg text-primary">404</h1><p className="my-4 text-muted">{isRTL ? 'الصفحة غير موجودة' : 'Page not found'}</p><Link className="text-secondary underline" to="/">{isRTL ? 'العودة للرئيسية' : 'Back to home'}</Link></div></main>;
}
export default function App() {
  const { pathname, search } = useLocation();
  return <ScreenErrorBoundary key={pathname+search}><Suspense fallback={<Loading />}>
    <Routes>
      {routes.filter(r => r.path !== '/forgot-password').map(({ path, Component }) =>
        <Route key={path} path={path} element={<Component key={pathname+search} />} />)}
      <Route element={<AuthLayout />}>
        {routes.filter(r => r.path === '/forgot-password').map(({path, Component}) => <Route key={path} path={path} element={<Component />} />)}
      </Route>
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense></ScreenErrorBoundary>;
}
