import { previewStorage } from '../../services/demoSession.js';
import { useLanguage } from '../../context/LanguageContext.jsx';

// The latest preview booking is passed between the payment, ticket and history screens.
// Do not use this preview store for real ticket issuance.
export default function DemoBookingCard({ history = false }) {
  const { isRTL } = useLanguage();
  let trip;
  try { trip = JSON.parse(previewStorage.getItem('masarDemoBooking') || 'null'); } catch { return null; }
  if (!trip) return null;
  const { route, date, depTime, university, direction, depLoc, arrLoc, price, reference, createdAt } = trip;
  const data = history ? {
    'data-booking-status':'confirmed','data-booking-timestamp':createdAt,'data-search-terms':reference+' '+route,
    'data-booking-ref':reference,'data-booking-direction':direction,'data-booking-univ':university,'data-booking-route':route,
    'data-booking-travel-date':date,'data-booking-time':depTime,'data-booking-date':createdAt,'data-booking-price':price,'data-booking-dep':depLoc,'data-booking-arr':arrLoc,'data-payment-status':'Paid'
  } : {
    'data-ticket-status':'valid','data-ticket-id':reference,'data-ticket-direction':direction,'data-ticket-univ':university,
    'data-ticket-route':route,'data-ticket-date':date,'data-ticket-time':depTime,'data-ticket-dep':depLoc,'data-ticket-arr':arrLoc,'data-ticket-price':price
  };
  return <article {...data} className={(history ? 'booking-record-card' : 'ticket-item-card')+' bg-light-surface rounded-xl border border-light-purple-border p-gutter-lg shadow-sm flex flex-col gap-gutter-md'}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className="text-label-sm text-light-purple">{isRTL ? 'آخر حجز تجريبي' : 'Latest demo booking'} · {reference}</span>
      <span className="rounded-full px-3 py-1 bg-light-success-container text-light-on-success-container text-label-sm">{isRTL ? 'مؤكد' : 'Confirmed'}</span>
    </div>
    <div><h3 className="text-title-lg text-light-primary">{route}</h3><p className="text-body-md text-light-on-surface-variant">{university} · {date} · {depTime}</p></div>
    <div className="flex items-center flex-wrap justify-between gap-3"><span className="font-semibold text-light-primary">{price}</span><a className={(history ? 'view-details-link' : 'view-ticket-link')+' inline-flex items-center gap-2 px-5 py-3 rounded-full bg-light-primary text-white'} href="/student/ticket">{isRTL ? 'عرض التذكرة' : 'View Ticket'}<span className="material-symbols-outlined rtl:rotate-180" aria-hidden="true">arrow_forward</span></a></div>
  </article>;
}
