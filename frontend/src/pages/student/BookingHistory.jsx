import asset1 from '../../assets/stitch/booking-history-illustration.png';
import DemoBookingCard from '../../components/stitch/DemoBookingCard.jsx';
import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/BookingHistory.js';
import PortalSidebar from '../../components/layout/PortalSidebar.jsx';
import asset0 from '../../assets/stitch/masar-logo.png';

// Visual structure converted from the team's approved Stitch export.
export default function BookingHistory() {
  return <PageFrame init={init} title={"Booking History — MASAR"} section="student">
<div className={"min-h-screen flex bg-light-background"}>
  <PortalSidebar variant="student" />
  <div id={"top"} className={"flex-1 min-w-0 flex flex-col"}>
    <header className={"sticky top-0 z-30 w-full bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant"}>
      <div className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-sm flex items-center justify-between gap-gutter-sm"}>
        <div className={"flex items-center gap-gutter-sm"}>
          <button id={"mobileMenuBtn"} type={"button"} aria-expanded={"false"} aria-controls={"mobileNavDrawer"} aria-label={"Toggle navigation menu"} className={"lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant text-light-primary hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"}>
            <span id={"mobileMenuIcon"} className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>{"menu"}</span>
          </button>
          <a href={"/"} className={"lg:hidden inline-flex items-center gap-gutter-xs"}>
            <img src={asset0} alt={"MASAR Logo"} className={"w-8 h-8 object-contain rounded-md bg-light-surface-variant p-1"} />
            <span className={"font-title text-title-md text-light-primary tracking-wider"} data-i18n={"brandName"}>{"MASAR"}</span>
          </a>
          <span className={"hidden lg:inline-block font-title text-title-md text-light-primary"} data-i18n={"topBarTitle"}>{"Booking History"}</span>
        </div>
        <div className={"flex items-center gap-1.5 sm:gap-gutter-sm"}>
          <button id={"langToggleBtn"} type={"button"} aria-label={"Switch language between English and Arabic"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-[40px] px-gutter-sm sm:px-gutter-md py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors duration-state-change ease-state-change"}>
            <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"translate"}</span>
            <span id={"langToggleLabel"} className={"text-label-lg"}>{"العربية"}</span>
          </button>
          <div className={"relative"}>
            <button id={"profileMenuBtn"} type={"button"} aria-expanded={"false"} aria-controls={"profileMenuDropdown"} className={"inline-flex items-center gap-gutter-xs min-h-[40px] ps-1.5 pe-3 py-1 rounded-full bg-light-surface border border-light-outline-variant hover:border-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors"}>
              <span className={"w-7 h-7 rounded-full bg-light-purple-container text-light-on-purple-container flex items-center justify-center"}>
                <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"person"}</span>
              </span>
              <span className={"hidden sm:inline text-label-lg text-light-primary"} data-i18n={"studentNamePlaceholder"}>{"[Student Name]"}</span>
              <span className={"material-symbols-outlined text-[18px] text-light-outline"} aria-hidden={"true"}>{"expand_more"}</span>
            </button>
            <div id={"profileMenuDropdown"} hidden={true} className={"absolute end-0 mt-2 w-48 bg-light-surface rounded-lg border border-light-outline-variant shadow-md py-gutter-xs z-40"}>
              <a href={"/student/profile"} className={"flex items-center gap-gutter-sm px-gutter-md py-gutter-sm text-body-md text-light-on-surface hover:bg-light-surface-variant"}>
                <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"person"}</span>
                <span data-i18n={"navMyProfile"}>{"My Profile"}</span>
              </a>
              <div className={"my-1 border-t border-light-outline-variant"}></div>
              <a href={"/login"} className={"flex items-center gap-gutter-sm px-gutter-md py-gutter-sm text-body-md text-light-error hover:bg-light-error-container"}>
                <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"logout"}</span>
                <span data-i18n={"signOut"}>{"Sign Out"}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div id={"mobileNavDrawer"} hidden={true} className={"lg:hidden border-t border-light-outline-variant bg-light-surface px-gutter-md py-gutter-md"}>
        <nav aria-label={"Mobile Dashboard Navigation"} className={"flex flex-col gap-gutter-xs"}>
          <a href={"/student/dashboard"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navDashboard"}>{"Dashboard"}</a>
          <a href={"/student/trips"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navBrowseTrips"}>{"Browse Trips"}</a>
          <a href={"/student/tickets"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navMyTickets"}>{"My Tickets"}</a>
          <a href={"/student/history"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-purple bg-light-purple-container/60"} data-i18n={"navBookingHistory"}>{"Booking History"}</a>
          <a href={"/student/profile"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navMyProfile"}>{"My Profile"}</a>
          <a href={"/login"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-error hover:bg-light-error-container"} data-i18n={"signOut"}>{"Sign Out"}</a>
        </nav>
      </div>
    </header>
    <main className={"flex-1 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl"}>
      <section className={"flex flex-col gap-gutter-xs"}>
        <h1 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"pageTitle"}>{" Booking History "}</h1>
        <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"pageSubtitle"}>{" Keep track of your previous bus booking activities and payment results. "}</p>
      </section>
      <section aria-label={"Booking Filters, Search, and Sort"} className={"flex flex-col gap-gutter-md"}>
        <div className={"flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md"}>
          <div className={"inline-flex flex-wrap items-center gap-gutter-xs bg-light-surface border border-light-outline-variant rounded-full p-1 self-start"}>
            <button type={"button"} data-filter={"all"} aria-pressed={"true"} className={"filter-tab-btn px-gutter-md py-1.5 rounded-full text-label-lg bg-light-purple text-light-on-purple transition-colors whitespace-nowrap"} data-i18n={"filterAll"}>{" All Bookings "}</button>
            <button type={"button"} data-filter={"confirmed"} aria-pressed={"false"} className={"filter-tab-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"filterSuccessful"}>{" Successful "}</button>
            <button type={"button"} data-filter={"cancelled"} aria-pressed={"false"} className={"filter-tab-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"filterCancelled"}>{" Cancelled "}</button>
            <button type={"button"} data-filter={"failed"} aria-pressed={"false"} className={"filter-tab-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"filterFailed"}>{" Payment Failed "}</button>
          </div>
          <div className={"flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm"}>
            <div className={"relative flex-1 sm:w-64"}>
              <span className={"material-symbols-outlined text-[18px] text-light-outline absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"} aria-hidden={"true"}>{"search"}</span>
              <input id={"historySearchInput"} type={"search"} aria-label={"Search by booking reference or route name"} placeholder={"Search reference or route..."} data-i18n-placeholder={"searchPlaceholder"} className={"w-full min-h-11 ps-9 pe-3 py-2 rounded-full bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-purple focus:ring-1 focus:ring-light-purple"} />
            </div>
            <div className={"relative sm:w-44"}>
              <select id={"historySortSelect"} aria-label={"Sort booking history by date"} className={"w-full min-h-11 ps-4 pe-9 py-2 rounded-full bg-light-surface border border-light-outline-variant text-label-lg text-light-primary focus:border-light-purple focus:ring-1 focus:ring-light-purple"}>
                <option value={"newest"} data-i18n={"sortNewest"}>{"Newest First"}</option>
                <option value={"oldest"} data-i18n={"sortOldest"}>{"Oldest First"}</option>
              </select>
            </div>
          </div>
        </div>
      </section>
      <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"}>
        <div className={"lg:col-span-8 flex flex-col gap-gutter-md"}>
          <div id={"historyListContainer"} className={"flex flex-col gap-gutter-md"}>
            <DemoBookingCard history />
            <article data-booking-status={"confirmed"} data-booking-timestamp={"2026-12-24"} data-search-terms={"[Booking Ref A] [Route Name A]"} data-booking-ref={"[Booking Ref A]"} data-booking-direction={"outbound"} data-booking-univ={"[University Campus Placeholder]"} data-booking-route={"[Route Name A]"} data-booking-travel-date={"[Travel Date]"} data-booking-time={"[Departure Time]"} data-booking-date={"[Booking Date A]"} data-booking-price={"[Ticket Price]"} data-payment-status={"Successful (Mock)"} className={"booking-record-card bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md transition-colors"}>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
                <div className={"flex items-center gap-gutter-sm"}>
                  <img src={asset0} alt={"MASAR Logo"} className={"w-9 h-9 object-contain rounded-md bg-light-surface-variant p-1 shrink-0"} />
                  <div className={"flex flex-col"}>
                    <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"ref1"}>{"[Booking Ref A]"}</span>
                    <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"sampleUniv"}>{"[University Campus Placeholder]"}</span>
                  </div>
                </div>
                <div className={"flex flex-wrap items-center gap-gutter-xs"}>
                  <span className={"px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"directionOutbound"}>{"Outbound"}</span>
                  <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                    <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"check_circle"}</span>
                    <span data-i18n={"statusConfirmed"}>{"Confirmed"}</span>
                  </span>
                </div>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter-md"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Bus Route"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"route1"}>{"[Route Name A]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"travelDateLabel"}>{"Travel Date & Time"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleTravelDateTime"}>{"[Travel Date] · [Departure Time]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"bookingDateLabel"}>{"Booking Date"}</span>
                  <span className={"text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"bookingDate1"}>{"[Booking Date A]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"priceLabel"}>{"Ticket Price"}</span>
                  <span className={"font-title text-title-md text-light-purple tabular-nums"} data-i18n={"samplePrice"}>{"[Ticket Price]"}</span>
                </div>
              </div>
              <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60"}>
                <div className={"flex items-center gap-gutter-xs text-body-md"}>
                  <span className={"text-light-on-surface-variant"} data-i18n={"paymentStatusLabel"}>{"Payment Status:"}</span>
                  <span className={"text-label-lg text-light-success"} data-i18n={"payStatusPaid"}>{"Successful (Mock)"}</span>
                </div>
                <a href={"/student/ticket"} className={"view-details-link inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors shrink-0"}>
                  <span className={"text-label-lg"} data-i18n={"viewDetailsBtn"}>{"View Details"}</span>
                  <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                </a>
              </div>
            </article>
            <article data-booking-status={"cancelled"} data-booking-timestamp={"2026-12-20"} data-search-terms={"[Booking Ref B] [Route Name B]"} data-booking-ref={"[Booking Ref B]"} data-booking-direction={"return"} data-booking-univ={"[University Campus Placeholder]"} data-booking-route={"[Route Name B]"} data-booking-travel-date={"[Travel Date]"} data-booking-time={"[Departure Time]"} data-booking-date={"[Booking Date B]"} data-booking-price={"[Ticket Price]"} data-payment-status={"Not Collected (Mock)"} className={"booking-record-card bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md transition-colors"}>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
                <div className={"flex items-center gap-gutter-sm"}>
                  <img src={asset0} alt={"MASAR Logo"} className={"w-9 h-9 object-contain rounded-md bg-light-surface-variant p-1 shrink-0"} />
                  <div className={"flex flex-col"}>
                    <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"ref2"}>{"[Booking Ref B]"}</span>
                    <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"sampleUniv"}>{"[University Campus Placeholder]"}</span>
                  </div>
                </div>
                <div className={"flex flex-wrap items-center gap-gutter-xs"}>
                  <span className={"px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm"} data-i18n={"directionReturn"}>{"Return"}</span>
                  <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant text-label-sm"}>
                    <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"cancel"}</span>
                    <span data-i18n={"statusCancelled"}>{"Cancelled"}</span>
                  </span>
                </div>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter-md"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Bus Route"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"route2"}>{"[Route Name B]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"travelDateLabel"}>{"Travel Date & Time"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleTravelDateTime"}>{"[Travel Date] · [Departure Time]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"bookingDateLabel"}>{"Booking Date"}</span>
                  <span className={"text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"bookingDate2"}>{"[Booking Date B]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"priceLabel"}>{"Ticket Price"}</span>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"samplePrice"}>{"[Ticket Price]"}</span>
                </div>
              </div>
              <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60"}>
                <div className={"flex items-center gap-gutter-xs text-body-md"}>
                  <span className={"text-light-on-surface-variant"} data-i18n={"paymentStatusLabel"}>{"Payment Status:"}</span>
                  <span className={"text-label-lg text-light-on-surface-variant"} data-i18n={"payStatusNotCollected"}>{"Not Collected (Mock)"}</span>
                </div>
                <button type={"button"} className={"open-record-modal-btn inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors shrink-0"}>
                  <span className={"text-label-lg"} data-i18n={"viewDetailsBtn"}>{"View Details"}</span>
                  <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                </button>
              </div>
            </article>
            <article data-booking-status={"failed"} data-booking-timestamp={"2026-12-18"} data-search-terms={"[Booking Ref C] [Route Name C]"} data-booking-ref={"[Booking Ref C]"} data-booking-direction={"outbound"} data-booking-univ={"[University Campus Placeholder]"} data-booking-route={"[Route Name C]"} data-booking-travel-date={"[Travel Date]"} data-booking-time={"[Departure Time]"} data-booking-date={"[Booking Date C]"} data-booking-price={"[Ticket Price]"} data-payment-status={"Failed"} className={"booking-record-card bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md transition-colors"}>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
                <div className={"flex items-center gap-gutter-sm"}>
                  <img src={asset0} alt={"MASAR Logo"} className={"w-9 h-9 object-contain rounded-md bg-light-surface-variant p-1 shrink-0"} />
                  <div className={"flex flex-col"}>
                    <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"ref3"}>{"[Booking Ref C]"}</span>
                    <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"sampleUniv"}>{"[University Campus Placeholder]"}</span>
                  </div>
                </div>
                <div className={"flex flex-wrap items-center gap-gutter-xs"}>
                  <span className={"px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"directionOutbound"}>{"Outbound"}</span>
                  <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"}>
                    <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"error"}</span>
                    <span data-i18n={"statusFailed"}>{"Payment Failed"}</span>
                  </span>
                </div>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter-md"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Bus Route"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"route3"}>{"[Route Name C]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"travelDateLabel"}>{"Travel Date & Time"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleTravelDateTime"}>{"[Travel Date] · [Departure Time]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"bookingDateLabel"}>{"Booking Date"}</span>
                  <span className={"text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"bookingDate3"}>{"[Booking Date C]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"priceLabel"}>{"Ticket Price"}</span>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"samplePrice"}>{"[Ticket Price]"}</span>
                </div>
              </div>
              <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60"}>
                <div className={"flex items-center gap-gutter-xs text-body-md"}>
                  <span className={"text-light-on-surface-variant"} data-i18n={"paymentStatusLabel"}>{"Payment Status:"}</span>
                  <span className={"text-label-lg text-light-error"} data-i18n={"payStatusFailed"}>{"Failed"}</span>
                </div>
                <button type={"button"} className={"open-record-modal-btn inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors shrink-0"}>
                  <span className={"text-label-lg"} data-i18n={"viewDetailsBtn"}>{"View Details"}</span>
                  <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                </button>
              </div>
            </article>
            <article data-booking-status={"confirmed"} data-booking-timestamp={"2026-12-12"} data-search-terms={"[Booking Ref D] [Route Name D]"} data-booking-ref={"[Booking Ref D]"} data-booking-direction={"return"} data-booking-univ={"[University Campus Placeholder]"} data-booking-route={"[Route Name D]"} data-booking-travel-date={"[Travel Date]"} data-booking-time={"[Departure Time]"} data-booking-date={"[Booking Date D]"} data-booking-price={"[Ticket Price]"} data-payment-status={"Successful (Mock)"} className={"booking-record-card bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md transition-colors"}>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
                <div className={"flex items-center gap-gutter-sm"}>
                  <img src={asset0} alt={"MASAR Logo"} className={"w-9 h-9 object-contain rounded-md bg-light-surface-variant p-1 shrink-0"} />
                  <div className={"flex flex-col"}>
                    <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"ref4"}>{"[Booking Ref D]"}</span>
                    <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"sampleUniv"}>{"[University Campus Placeholder]"}</span>
                  </div>
                </div>
                <div className={"flex flex-wrap items-center gap-gutter-xs"}>
                  <span className={"px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm"} data-i18n={"directionReturn"}>{"Return"}</span>
                  <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                    <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"check_circle"}</span>
                    <span data-i18n={"statusConfirmed"}>{"Confirmed"}</span>
                  </span>
                </div>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter-md"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Bus Route"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"route4"}>{"[Route Name D]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"travelDateLabel"}>{"Travel Date & Time"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleTravelDateTime"}>{"[Travel Date] · [Departure Time]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"bookingDateLabel"}>{"Booking Date"}</span>
                  <span className={"text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"bookingDate4"}>{"[Booking Date D]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"priceLabel"}>{"Ticket Price"}</span>
                  <span className={"font-title text-title-md text-light-purple tabular-nums"} data-i18n={"samplePrice"}>{"[Ticket Price]"}</span>
                </div>
              </div>
              <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60"}>
                <div className={"flex items-center gap-gutter-xs text-body-md"}>
                  <span className={"text-light-on-surface-variant"} data-i18n={"paymentStatusLabel"}>{"Payment Status:"}</span>
                  <span className={"text-label-lg text-light-success"} data-i18n={"payStatusPaid"}>{"Successful (Mock)"}</span>
                </div>
                <a href={"/student/ticket"} className={"view-details-link inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors shrink-0"}>
                  <span className={"text-label-lg"} data-i18n={"viewDetailsBtn"}>{"View Details"}</span>
                  <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                </a>
              </div>
            </article>
          </div>
          <div id={"emptyHistoryState"} hidden={true} className={"bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md"}>
            <div className={"w-16 h-16 rounded-full bg-light-purple-container text-light-purple flex items-center justify-center"}>
              <span className={"material-symbols-outlined text-[32px]"} aria-hidden={"true"}>{"history"}</span>
            </div>
            <div className={"flex flex-col gap-gutter-xs max-w-md"}>
              <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"emptyTitle"}>{"No Booking History Yet"}</h2>
              <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"emptyDesc"}>{" Your previous booking activities will appear here once you start booking university bus trips. "}</p>
            </div>
            <a href={"/student/trips"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-purple text-light-on-purple hover:bg-light-primary transition-colors"}>
              <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"directions_bus"}</span>
              <span className={"text-label-lg"} data-i18n={"browseTripsBtn"}>{"Browse Trips"}</span>
            </a>
          </div>
        </div>
        <aside className={"lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-md"}>
  <div className={"bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md shadow-sm flex flex-col gap-gutter-md"}>
    <div className={"overflow-hidden rounded-lg bg-light-background border border-light-outline-variant/60"}>
      <img src={asset1} alt={"3D illustration of a floating digital travel history timeline with layered booking record cards"} className={"w-full h-auto object-cover"} />
    </div>
    <div className={"flex flex-col gap-gutter-xs px-gutter-xs pb-gutter-xs"}>
      <h2 className={"font-title text-title-md text-light-primary"} data-i18n={"visualTitle"}>{"Complete Booking Timeline"}</h2>
      <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"visualDesc"}>{" Review past booking references, payment outcomes, and access digital tickets for confirmed trips. "}</p>
    </div>
  </div>
</aside>
      </div>
    </main>
    <footer className={"border-t border-light-outline-variant bg-light-surface mt-auto"}>
      <div className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-label-sm text-light-on-surface-variant"}>
        <span data-i18n={"footerCopy"}>{"© 2026 MASAR. University Bus Ticket Booking & Management."}</span>
        <div className={"flex items-center gap-gutter-md"}>
          <a href={"/privacy#privacy-policy"} className={"hover:text-light-purple transition-colors"} data-i18n={"privacyLink"}>{"Privacy Policy"}</a>
          <a href={"/about#contact-us"} className={"hover:text-light-purple transition-colors"} data-i18n={"helpLink"}>{"Support"}</a>
        </div>
      </div>
    </footer>
  </div>
</div>
<div id={"bookingDetailsModal"} hidden={true} role={"dialog"} aria-modal={"true"} aria-labelledby={"modalTitle"} className={"fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-primary/40 backdrop-blur-sm"}>
  <div className={"w-full max-w-lg bg-light-surface rounded-xl border border-light-outline-variant shadow-lg p-gutter-lg flex flex-col gap-gutter-md"}>
    <div className={"flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
      <div className={"flex flex-col"}>
        <h2 id={"modalTitle"} className={"font-title text-title-lg text-light-primary"} data-i18n={"modalHeading"}>{"Booking Record Details"}</h2>
        <span id={"modalRef"} className={"text-label-sm text-light-on-surface-variant tabular-nums"}></span>
      </div>
      <button id={"closeModalBtn"} type={"button"} aria-label={"Close booking details"} className={"w-9 h-9 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-variant hover:text-light-primary"}>
        <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"close"}</span>
      </button>
    </div>
    <div className={"grid grid-cols-1 sm:grid-cols-2 gap-gutter-md text-body-md"}>
      <div className={"flex flex-col gap-0.5"}>
        <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Bus Route"}</span>
        <span id={"modalRoute"} className={"font-title text-title-md text-light-primary"}></span>
      </div>
      <div className={"flex flex-col gap-0.5"}>
        <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"directionLabel"}>{"Journey Direction"}</span>
        <span id={"modalDirection"} className={"text-light-primary"}></span>
      </div>
      <div className={"flex flex-col gap-0.5"}>
        <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"travelDateLabel"}>{"Travel Date & Time"}</span>
        <span id={"modalTravelDateTime"} className={"text-light-primary tabular-nums"}></span>
      </div>
      <div className={"flex flex-col gap-0.5"}>
        <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"bookingDateLabel"}>{"Booking Date"}</span>
        <span id={"modalBookingDate"} className={"text-light-primary tabular-nums"}></span>
      </div>
      <div className={"flex flex-col gap-0.5"}>
        <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"bookingStatusLabel"}>{"Booking Status"}</span>
        <span id={"modalBookingStatus"} className={"font-semibold"}></span>
      </div>
      <div className={"flex flex-col gap-0.5"}>
        <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"paymentStatusLabel"}>{"Payment Status"}</span>
        <span id={"modalPaymentStatus"} className={"font-semibold"}></span>
      </div>
    </div>
    <div className={"rounded-lg bg-light-surface-variant border border-light-outline-variant p-gutter-md flex items-start gap-gutter-sm"}>
      <span className={"material-symbols-outlined text-[20px] text-light-on-surface-variant shrink-0"} aria-hidden={"true"}>{"info"}</span>
      <p className={"text-label-sm text-light-on-surface-variant text-pretty"} data-i18n={"noQrNotice"}>{" No digital QR ticket is issued for cancelled or failed-payment bookings. "}</p>
    </div>
    <div className={"flex justify-end pt-gutter-xs"}>
      <button id={"modalDoneBtn"} type={"button"} className={"min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple text-label-lg transition-colors"} data-i18n={"closeBtn"}>{" Close "}</button>
    </div>
  </div>
</div>
  </PageFrame>;
}
