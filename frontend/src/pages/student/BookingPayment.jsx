import asset1 from '../../assets/stitch/booking-review-wallet-payment-illustration.png';
import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/BookingPayment.js';
import PortalSidebar from '../../components/layout/PortalSidebar.jsx';
import asset0 from '../../assets/stitch/masar-logo.png';

// Visual structure converted from the team's approved Stitch export.
export default function BookingPayment() {
  return <PageFrame init={init} title={"Booking Review & Payment — MASAR"} section="student">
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
          <span className={"hidden lg:inline-block font-title text-title-md text-light-primary"} data-i18n={"topBarTitle"}>{"Booking Review & Payment"}</span>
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
          <a href={"/student/trips"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-purple bg-light-purple-container/60"} data-i18n={"navBrowseTrips"}>{"Browse Trips"}</a>
          <a href={"/student/tickets"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navMyTickets"}>{"My Tickets"}</a>
          <a href={"/student/history"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navBookingHistory"}>{"Booking History"}</a>
          <a href={"/student/profile"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navMyProfile"}>{"My Profile"}</a>
          <a href={"/login"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-error hover:bg-light-error-container"} data-i18n={"signOut"}>{"Sign Out"}</a>
        </nav>
      </div>
    </header>
    <main className={"flex-1 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl"}>
      <div className={"flex flex-col gap-gutter-sm"}>
        <a href={"/student/trips"} className={"inline-flex items-center self-start gap-gutter-xs text-label-lg text-light-purple hover:underline"}>
          <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_back"}</span>
          <span data-i18n={"backToTrips"}>{"Back to Browse Trips"}</span>
        </a>
        <div className={"flex flex-col gap-gutter-xs"}>
          <h1 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"pageTitle"}>{" Booking Review & Payment "}</h1>
          <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"pageSubtitle"}>{" Review your selected trip details and complete your payment securely. "}</p>
        </div>
      </div>
      <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"}>
        <div id={"bookingReviewSection"} className={"lg:col-span-7 flex flex-col gap-gutter-lg"}>
          <section aria-live={"polite"} className={"bg-light-purple-container/60 rounded-xl border border-light-purple-border p-gutter-md md:p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"}>
            <div className={"flex items-start gap-gutter-sm"}>
              <div className={"w-10 h-10 rounded-lg bg-light-surface border border-light-purple-border flex items-center justify-center shrink-0"}>
                <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"timer"}</span>
              </div>
              <div className={"flex flex-col gap-0.5"}>
                <span className={"font-title text-title-md text-light-primary"} data-i18n={"reservationTitle"}>{" Temporary Seat Reservation "}</span>
                <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"reservationNotice"}>{" Your selected seat is temporarily reserved for 10 minutes while you complete the payment. "}</p>
                <p id={"reservationExpiryNote"} className={"text-label-sm text-light-on-purple-container pt-0.5"} data-i18n={"reservationExpiryNotice"}>{" If payment is not completed within 10 minutes, the temporary reservation expires and the seat becomes available again. "}</p>
              </div>
            </div>
            <div className={"flex sm:flex-col items-center sm:items-end justify-between gap-1 px-gutter-md py-gutter-sm rounded-lg bg-light-surface border border-light-purple-border shrink-0"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"timeRemainingLabel"}>{"Time Remaining"}</span>
              <span id={"countdownTimer"} className={"font-headline text-headline-md text-light-purple tabular-nums"}>{"10:00"}</span>
            </div>
          </section>
          <section className={"bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"}>
            <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-md border-b border-light-outline-variant"}>
              <div className={"flex items-center gap-gutter-sm"}>
                <div className={"w-10 h-10 rounded-lg bg-light-purple-container border border-light-purple-border flex items-center justify-center shrink-0"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"confirmation_number"}</span>
                </div>
                <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"summaryHeading"}>{"Booking Summary"}</h2>
              </div>
              <span id={"summaryDirectionBadge"} className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
                <span data-i18n={"directionOutbound"}>{"Outbound Trip"}</span>
              </span>
            </div>
            <div className={"grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"}>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"univLabel"}>{"University / Destination"}</span>
                <span id={"summaryUniversity"} className={"font-title text-title-md text-light-primary"} data-i18n={"sampleUniv"}>{"[University Campus Placeholder]"}</span>
              </div>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Bus Route"}</span>
                <span id={"summaryRoute"} className={"font-title text-title-md text-light-primary"} data-i18n={"sampleRoute"}>{"[Sample Route Name A]"}</span>
              </div>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"dateLabel"}>{"Travel Date"}</span>
                <span id={"summaryDate"} className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"sampleDate"}>{"[Travel Date Placeholder]"}</span>
              </div>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"ticketPriceLabel"}>{"Ticket Price"}</span>
                <span id={"summaryTicketPrice"} className={"font-title text-title-md text-light-purple tabular-nums"} data-i18n={"samplePrice"}>{"[Ticket Price]"}</span>
              </div>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"depTimeLabel"}>{"Departure Time"}</span>
                <span id={"summaryDepTime"} className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"sampleDepTime"}>{"[Departure Time]"}</span>
              </div>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"arrTimeLabel"}>{"Arrival Time"}</span>
                <span id={"summaryArrTime"} className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"sampleArrTime"}>{"[Arrival Time]"}</span>
              </div>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"depPointLabel"}>{"Departure Location"}</span>
                <span id={"summaryDepLoc"} className={"font-title text-title-md text-light-primary"} data-i18n={"sampleDepPoint"}>{"[Departure Location]"}</span>
              </div>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"arrPointLabel"}>{"Arrival Location"}</span>
                <span id={"summaryArrLoc"} className={"font-title text-title-md text-light-primary"} data-i18n={"sampleArrPoint"}>{"[Arrival Location]"}</span>
              </div>
            </div>
          </section>
          <section className={"bg-light-surface rounded-xl border border-light-purple-border p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"}>
            <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-md border-b border-light-outline-variant"}>
              <div className={"flex items-center gap-gutter-sm"}>
                <div className={"w-10 h-10 rounded-lg bg-light-primary-container flex items-center justify-center shrink-0"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-secondary"} aria-hidden={"true"}>{"payments"}</span>
                </div>
                <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"paymentHeading"}>{"Mock Payment"}</h2>
              </div>
              <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm"} data-i18n={"paymentSummaryBadge"}>{" Payment Summary "}</span>
            </div>
            <div className={"flex flex-col gap-gutter-sm"}>
              <div className={"flex items-center justify-between gap-gutter-sm"}>
                <span className={"text-body-md text-light-on-surface-variant"} data-i18n={"paymentMethodLabel"}>{"Payment Method"}</span>
                <span className={"font-title text-title-md text-light-primary"} data-i18n={"paymentMethodValue"}>{"Mock Payment"}</span>
              </div>
              <div className={"flex items-center justify-between gap-gutter-sm"}>
                <span className={"text-body-md text-light-on-surface-variant"} data-i18n={"ticketPriceRowLabel"}>{"Ticket Price"}</span>
                <span id={"paymentTicketPrice"} className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"samplePrice"}>{"[Ticket Price]"}</span>
              </div>
              <div className={"pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm"}>
                <span className={"font-title text-title-md text-light-primary"} data-i18n={"totalAmountLabel"}>{"Total Amount"}</span>
                <span id={"paymentTotalAmount"} className={"font-headline text-headline-md text-light-purple tabular-nums"} data-i18n={"samplePrice"}>{"[Ticket Price]"}</span>
              </div>
            </div>
            <div className={"p-gutter-md rounded-lg bg-light-background border border-light-outline-variant flex flex-col gap-gutter-sm"}>
              <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm"}>
                <div className={"flex flex-wrap items-center gap-gutter-xs"}>
                  <span className={"material-symbols-outlined text-[18px] text-light-purple shrink-0"} aria-hidden={"true"}>{"tune"}</span>
                  <span className={"text-label-lg text-light-on-surface"} data-i18n={"mockOutcomeLabel"}>{"Mock Payment Outcome"}</span>
                  <span className={"px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"mockPaymentBadge"}>{"Mock Payment — No Real Money Charged"}</span>
                </div>
                <div className={"inline-flex rounded-full bg-light-surface border border-light-outline-variant p-0.5 self-start sm:self-auto"} role={"group"} aria-label={"Mock Payment Outcome"}>
                  <button id={"outcomeSuccessBtn"} type={"button"} aria-pressed={"true"} className={"px-gutter-md py-1 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors"} data-i18n={"outcomeSuccessOpt"}>{" Success "}</button>
                  <button id={"outcomeFailBtn"} type={"button"} aria-pressed={"false"} className={"px-gutter-md py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors"} data-i18n={"outcomeFailOpt"}>{" Failure "}</button>
                </div>
              </div>
              <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"mockPaymentTrialNotice"}>{" This is a simulated payment process used during the MVP testing period. No real money is collected. "}</p>
            </div>
            <div className={"p-gutter-md rounded-lg bg-light-background border border-light-outline-variant flex items-start gap-gutter-sm"}>
              <span className={"material-symbols-outlined text-[18px] text-light-purple shrink-0 mt-0.5"} aria-hidden={"true"}>{"verified_user"}</span>
              <span className={"text-body-md text-light-on-surface-variant"} data-i18n={"paymentNotice"}>{" A digital ticket and separate QR Code for this trip leg are generated and added to My Tickets only after successful payment. If payment fails, no valid ticket is issued. "}</span>
            </div>
            <div className={"flex flex-wrap items-center gap-gutter-md pt-gutter-xs"}>
              <button id={"payNowBtn"} type={"button"} className={"flex-1 sm:flex-none inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors duration-state-change"}>
                <span className={"text-label-lg"} data-i18n={"payNowBtn"}>{"Pay Now"}</span>
                <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
              </button>
              <a href={"/student/trips"} className={"inline-flex items-center justify-center min-h-12 px-gutter-lg py-gutter-sm rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container transition-colors"}>
                <span className={"text-label-lg"} data-i18n={"cancelBtn"}>{"Cancel"}</span>
              </a>
            </div>
            <p className={"text-label-sm text-light-on-surface-variant pt-gutter-xs border-t border-light-outline-variant/60"} data-i18n={"cancellationPolicyNote"}>{" Bookings can be cancelled or modified within 30 minutes of booking, provided the trip has not departed. "}</p>
          </section>
        </div>
        <div id={"paymentSuccessPanel"} hidden={true} className={"lg:col-span-7 bg-light-surface rounded-xl border border-light-purple-border p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-lg"}>
          <div className={"w-16 h-16 rounded-full bg-light-success-container text-light-on-success-container flex items-center justify-center"}>
            <span className={"material-symbols-outlined text-[32px]"} aria-hidden={"true"}>{"check_circle"}</span>
          </div>
          <div className={"flex flex-col gap-gutter-xs"}>
            <h2 className={"font-headline text-headline-md text-light-primary"} data-i18n={"successTitle"}>{"Payment Successful!"}</h2>
            <p className={"text-body-md text-light-on-surface-variant max-w-prose"} data-i18n={"successDesc"}>{" Your booking payment status is now successful. A separate digital ticket and QR Code have been generated for this trip leg and are now available in My Tickets. "}</p>
          </div>
          <div className={"w-full max-w-md rounded-xl bg-light-background border border-light-purple-border p-gutter-lg flex flex-col sm:flex-row items-center gap-gutter-md text-start"}>
            <div className={"w-24 h-24 rounded-lg bg-light-surface border border-light-outline-variant flex items-center justify-center shrink-0"}>
              <span className={"material-symbols-outlined text-[56px] text-light-primary"} aria-hidden={"true"}>{"qr_code_2"}</span>
            </div>
            <div className={"flex flex-col gap-1 min-w-0"}>
              <span className={"inline-flex items-center self-start px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container text-label-sm"} data-i18n={"qrIssuedBadge"}>{"Digital QR Ticket"}</span>
              <span id={"issuedTicketRoute"} className={"font-title text-title-md text-light-primary truncate"}>{"[Sample Route Name A]"}</span>
              <span id={"issuedTicketMeta"} className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"[Travel Date Placeholder] · [Departure Time]"}</span>
              <span id={"issuedTicketCode"} className={"text-label-sm text-light-purple tabular-nums"}>{"MSR-QR-2026-8419"}</span>
            </div>
          </div>
          <div className={"flex flex-wrap items-center justify-center gap-gutter-md"}>
            <a href={"/student/ticket"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-12 px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple transition-colors"}>
              <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"confirmation_number"}</span>
              <span className={"text-label-lg"} data-i18n={"viewMyTicketBtn"}>{"View My Ticket"}</span>
            </a>
            <a href={"/student/trips"} className={"inline-flex items-center justify-center min-h-12 px-gutter-lg py-gutter-sm rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple transition-colors"}>
              <span className={"text-label-lg"} data-i18n={"bookAnotherBtn"}>{"Book Another Trip"}</span>
            </a>
          </div>
        </div>
        <div id={"paymentFailedPanel"} hidden={true} className={"lg:col-span-7 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-lg"}>
          <div className={"w-16 h-16 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center"}>
            <span className={"material-symbols-outlined text-[32px]"} aria-hidden={"true"}>{"error"}</span>
          </div>
          <div className={"flex flex-col gap-gutter-xs"}>
            <h2 className={"font-headline text-headline-md text-light-primary"} data-i18n={"failedTitle"}>{"Payment Failed"}</h2>
            <p className={"text-body-md text-light-on-surface-variant max-w-prose"} data-i18n={"failedDesc"}>{" Your payment could not be completed. No ticket has been issued, and your temporarily reserved seat has been released. "}</p>
          </div>
          <div className={"flex flex-wrap items-center justify-center gap-gutter-md"}>
            <button id={"tryAgainBtn"} type={"button"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-12 px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple transition-colors"}>
              <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"refresh"}</span>
              <span className={"text-label-lg"} data-i18n={"tryAgainBtn"}>{"Try Again"}</span>
            </button>
            <a href={"/student/trips"} className={"inline-flex items-center justify-center min-h-12 px-gutter-lg py-gutter-sm rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple transition-colors"}>
              <span className={"text-label-lg"} data-i18n={"backToTrips"}>{"Back to Browse Trips"}</span>
            </a>
          </div>
        </div>
        <aside className={"lg:col-span-5"}>
  <div className={"bg-light-surface rounded-xl border border-light-purple-border p-gutter-md shadow-sm flex flex-col gap-gutter-md"}>
    <div className={"rounded-lg bg-light-background overflow-hidden border border-light-outline-variant/60"}>
      <img src={asset1} alt={"3D digital bus ticket, payment card, QR element, and modern shuttle bus illustration"} className={"w-full h-auto object-cover"} />
    </div>
    <div className={"px-gutter-xs pb-gutter-xs flex flex-col gap-gutter-xs"}>
      <span className={"font-title text-title-md text-light-primary"} data-i18n={"visualTitle"}>{"Instant Digital Bus Ticket"}</span>
      <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"visualDesc"}>{" Every completed MASAR booking generates an independent digital QR ticket for your selected bus trip. "}</p>
    </div>
  </div>
</aside>
      </div>
    </main>
    <footer className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm text-light-on-surface-variant"}>
      <span className={"text-label-sm"} data-i18n={"footerCopy"}>{"© 2026 MASAR. University Bus Ticket Booking & Management."}</span>
      <div className={"flex items-center gap-gutter-md"}>
        <a href={"/privacy#privacy-policy"} className={"text-label-sm hover:text-light-purple transition-colors"} data-i18n={"privacyLink"}>{"Privacy Policy"}</a>
        <a href={"/about#contact-us"} className={"text-label-sm hover:text-light-purple transition-colors"} data-i18n={"helpLink"}>{"Support"}</a>
      </div>
    </footer>
  </div>
</div>
  </PageFrame>;
}
