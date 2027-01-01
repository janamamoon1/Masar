import { useLocation } from 'react-router-dom';
import logo from '../../assets/stitch/masar-logo.png';

const student = [
  ['Dashboard', 'navDashboard', 'dashboard', '/student/dashboard'],
  ['Browse Trips', 'navBrowseTrips', 'directions_bus', '/student/trips'],
  ['My Tickets', 'navMyTickets', 'confirmation_number', '/student/tickets'],
  ['Booking History', 'navBookingHistory', 'history', '/student/history'],
  ['My Profile', 'navMyProfile', 'person', '/student/profile'],
];
const operator = [
  ['Dashboard', 'navDashboard', 'dashboard', '/operator/dashboard'],
  ['My Assigned Trips', 'navAssignedTrips', 'directions_bus', '/operator/trips'],
  ['Passenger Lists', 'navPassengerLists', 'groups', '/operator/passengers', true],
  ['QR Scanner', 'navQrScanner', 'qr_code_scanner', '/operator/scanner'],
  ['Validation History', 'navValidationHistory', 'fact_check', '/operator/history', true],
];

export default function PortalSidebar({ variant }) {
  const { pathname } = useLocation();
  const isOperator = variant === 'operator';
  const items = isOperator ? operator : student;
  const activePath = ({
    '/student/booking/payment': '/student/trips',
    '/student/ticket': '/student/tickets',
    '/operator/verification': '/operator/scanner',
  })[pathname] || pathname;
  return (
    <aside className="hidden lg:flex lg:w-64 lg:shrink-0 flex-col justify-between bg-light-surface border-e border-light-outline-variant p-gutter-md">
      <div className="flex flex-col gap-gutter-lg">
        <a href="/" className="inline-flex items-center gap-gutter-sm px-gutter-xs py-1 rounded-lg focus-visible:ring-2 focus-visible:ring-light-purple">
          <img src={logo} alt="MASAR Logo" className="w-11 h-11 object-contain rounded-md bg-light-surface-variant p-1" />
          <div className="flex flex-col">
            <span className="font-title text-title-lg text-light-primary tracking-wider" data-i18n="brandName">MASAR</span>
            <span className="text-label-sm text-light-secondary" data-i18n={isOperator ? 'operatorPortalLabel' : 'brandTagline'}>{isOperator ? 'Operator Portal' : 'University Bus Portal'}</span>
          </div>
        </a>
        <nav aria-label={isOperator ? 'Operator navigation' : 'Student navigation'} className="flex flex-col gap-gutter-xs">
          {items.map(([label, key, icon, path, ownerOnly]) => {
            const active = activePath === path;
            return <a key={path} href={path} data-owner-only={ownerOnly ? 'true' : undefined} aria-current={active ? 'page' : undefined}
              className={'flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg border transition-colors ' + (active ? 'bg-light-purple-container text-light-on-purple-container border-light-purple-border' : 'text-light-on-surface-variant border-transparent hover:bg-light-surface-variant hover:text-light-primary')}>
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">{icon}</span>
              <span className="text-label-lg" data-i18n={key}>{label}</span>
            </a>;
          })}
        </nav>
      </div>
      <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
        <a href={isOperator ? '/' : '/login'} data-sign-out="true" className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container">
          <span className="material-symbols-outlined text-[22px] rtl:rotate-180" aria-hidden="true">logout</span>
          <span className="text-label-lg" data-i18n="signOut">Sign Out</span>
        </a>
      </div>
    </aside>
  );
}
