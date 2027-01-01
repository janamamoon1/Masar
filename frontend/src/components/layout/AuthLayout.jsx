import { Outlet } from 'react-router-dom';
import AuthHeader from './AuthHeader.jsx';
import AuthFooter from './AuthFooter.jsx';

export default function AuthLayout() {
  return (
    <div className="min-h-screen min-h-[100dvh] flex flex-col bg-background">
      <AuthHeader />
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 md:px-8 py-6 md:py-12 flex items-center justify-center">
        <Outlet />
      </main>
      <AuthFooter />
    </div>
  );
}
