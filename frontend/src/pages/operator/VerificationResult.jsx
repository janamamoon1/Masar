import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/VerificationResult.js';
import PortalSidebar from '../../components/layout/PortalSidebar.jsx';
import asset0 from '../../assets/stitch/masar-logo.png';
import asset1 from '../../assets/stitch/ticket-verification-result-illustration.png';

// Visual structure converted from the team's approved Stitch export.
export default function VerificationResult() {
  return <PageFrame init={init} title={"Ticket Verification Result — MASAR Operator Portal"} section="operator">
<div className={"min-h-screen flex bg-light-background"}>
  <PortalSidebar variant="operator" />
  <div id={"top"} className={"flex-1 min-w-0 flex flex-col relative"}>
    <header className={"sticky top-0 z-30 w-full bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant"}>
      <div className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm"}>
        <div className={"flex flex-wrap items-center gap-gutter-sm"}>
          <button id={"mobileMenuBtn"} type={"button"} aria-expanded={"false"} aria-controls={"mobileNavDrawer"} aria-label={"Toggle navigation menu"} className={"lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant text-light-primary hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"}>
            <span id={"mobileMenuIcon"} className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>{"menu"}</span>
          </button>
          <a href={"/"} className={"lg:hidden inline-flex items-center gap-gutter-xs"}>
            <img src={asset0} alt={"MASAR Logo"} className={"w-8 h-8 object-contain rounded-md bg-light-surface-variant p-1"} />
            <span className={"font-title text-title-md text-light-primary tracking-wider"} data-i18n={"brandName"}>{"MASAR"}</span>
          </a>
          <div className={"hidden lg:flex flex-wrap items-center gap-gutter-sm"}>
            <span className={"font-title text-title-md text-light-primary"} data-i18n={"topBarTitle"}>{"Ticket Verification Result"}</span>
            <span className={"px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"operatorPortalLabel"}>{"Operator Portal"}</span>
          </div>
        </div>
        <div className={"flex items-center gap-1.5 sm:gap-gutter-sm"}>
          <button id={"langToggleBtn"} type={"button"} aria-label={"Switch language between English and Arabic"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-[40px] px-gutter-sm sm:px-gutter-md py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors duration-state-change ease-state-change"}>
            <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"translate"}</span>
            <span id={"langToggleLabel"} className={"text-label-lg"}>{"العربية"}</span>
          </button>
          <div className={"inline-flex items-center gap-gutter-xs min-h-[40px] ps-1.5 pe-3 py-1 rounded-full bg-light-surface border border-light-outline-variant"}>
            <span className={"w-7 h-7 rounded-full bg-light-purple-container text-light-purple flex items-center justify-center"}>
              <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"badge"}</span>
            </span>
            <span className={"hidden sm:inline text-label-lg text-light-primary"} data-i18n={"operatorNamePlaceholder"}>{"[Operator Name]"}</span>
          </div>
        </div>
      </div>
      <div id={"mobileNavDrawer"} hidden={true} className={"lg:hidden border-t border-light-outline-variant bg-light-surface px-gutter-md py-gutter-md"}>
        <nav aria-label={"Mobile Operator Navigation"} className={"flex flex-col gap-gutter-xs"}>
          <a href={"/operator/dashboard"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navDashboard"}>{"Dashboard"}</a>
          <a href={"/operator/trips"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navAssignedTrips"}>{"My Assigned Trips"}</a>
          <a href={"/operator/passengers"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navPassengerLists"}>{"Passenger Lists"}</a>
          <a href={"/operator/scanner"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-purple bg-light-purple-container/60"} data-i18n={"navQrScanner"}>{"QR Scanner"}</a>
          <a href={"/operator/history"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navValidationHistory"}>{"Validation History"}</a>
          <a href={"/"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-error hover:bg-light-error-container"} data-i18n={"signOut"}>{"Sign Out"}</a>
        </nav>
      </div>
    </header>
    <main className={"relative flex-1 overflow-hidden"}>
      <div aria-hidden={"true"} className={"pointer-events-none select-none absolute inset-0 z-0"}>
        <img src={asset1} alt={""} className={"w-full h-full object-cover object-center rtl:scale-x-[-1] opacity-90"} />
        <div className={"absolute inset-0 bg-gradient-to-r from-light-background/95 via-light-background/85 to-light-background/55 rtl:bg-gradient-to-l"}></div>
      </div>
      <div className={"relative z-10 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg"}>
        <section className={"flex flex-col gap-gutter-xs"}>
          <div>
            <a href={"/operator/scanner"} className={"inline-flex items-center gap-1.5 text-label-lg text-light-purple hover:text-light-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple rounded-md px-1 py-0.5"}>
              <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_back"}</span>
              <span data-i18n={"backToScanner"}>{"Back to QR Scanner"}</span>
            </a>
          </div>
          <div className={"flex flex-wrap items-center gap-gutter-sm"}>
            <h1 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"pageTitle"}>{" Ticket Verification Result "}</h1>
          </div>
          <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"pageSubtitle"}>{" View the result of the scanned passenger ticket. "}</p>
        </section>
        <section aria-label={"Current Trip Information"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-md md:p-gutter-lg shadow-sm"}>
          <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm mb-gutter-sm border-b border-light-outline-variant"}>
            <div className={"flex items-center gap-gutter-xs"}>
              <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"directions_bus"}</span>
              <h2 className={"font-title text-title-md text-light-primary"} data-i18n={"currentTripHeading"}>{"Checking Against Selected Trip"}</h2>
            </div>
            <span className={"px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"authorizedOperatorBadge"}>{"Authorized Operator"}</span>
          </div>
          <div className={"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-md"}>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"tripRefLabel"}>{"Trip Reference"}</span>
              <span id={"selectedTripRefVal"} className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"tripRefValue"}>{"[Trip Ref A]"}</span>
            </div>
            <div className={"flex flex-col gap-0.5 col-span-2 sm:col-span-2 lg:col-span-1"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"universityLabel"}>{"University"}</span>
              <span id={"selectedUnivVal"} className={"text-body-md text-light-primary"} data-i18n={"universityValue"}>{"[University Campus]"}</span>
            </div>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Route / Destination"}</span>
              <span id={"selectedRouteVal"} className={"font-title text-title-md text-light-primary"} data-i18n={"routeValue"}>{"[Route Name A]"}</span>
            </div>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"travelDateLabel"}>{"Travel Date"}</span>
              <span id={"selectedDateVal"} className={"text-body-md text-light-primary tabular-nums"} data-i18n={"travelDateValue"}>{"[Travel Date]"}</span>
            </div>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"departureLabel"}>{"Departure Time"}</span>
              <span id={"selectedTimeVal"} className={"text-body-md text-light-primary tabular-nums"} data-i18n={"departureValue"}>{"[Time]"}</span>
            </div>
          </div>
        </section>
        <section aria-label={"Ticket Verification Outcome"} className={"flex flex-col items-center gap-gutter-md"}>
          <div className={"w-full max-w-2xl flex flex-wrap items-center justify-center gap-1.5 bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant rounded-2xl sm:rounded-full p-1.5"}>
            <button type={"button"} data-result-state={"valid"} aria-pressed={"true"} className={"result-state-tab px-3 py-1.5 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors whitespace-nowrap"} data-i18n={"tabValid"}>{"Valid"}</button>
            <button type={"button"} data-result-state={"used"} aria-pressed={"false"} className={"result-state-tab px-3 py-1.5 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"tabUsed"}>{"Already Used"}</button>
            <button type={"button"} data-result-state={"invalid"} aria-pressed={"false"} className={"result-state-tab px-3 py-1.5 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"tabInvalid"}>{"Invalid"}</button>
            <button type={"button"} data-result-state={"expired"} aria-pressed={"false"} className={"result-state-tab px-3 py-1.5 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"tabExpired"}>{"Expired"}</button>
            <button type={"button"} data-result-state={"cancelled"} aria-pressed={"false"} className={"result-state-tab px-3 py-1.5 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"tabCancelled"}>{"Cancelled"}</button>
            <button type={"button"} data-result-state={"wrong-trip"} aria-pressed={"false"} className={"result-state-tab px-3 py-1.5 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"tabWrongTrip"}>{"Wrong Trip"}</button>
            <button type={"button"} data-result-state={"unauthorized"} aria-pressed={"false"} className={"result-state-tab px-3 py-1.5 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"tabUnauthorized"}>{"Access Denied"}</button>
          </div>
          <div className={"w-full max-w-2xl bg-light-surface/95 backdrop-blur-md rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm"}>
            <div id={"resultValid"} className={"result-panel flex flex-col items-center text-center gap-gutter-md"}>
              <span className={"w-20 h-20 rounded-full bg-light-success-container text-light-on-success-container flex items-center justify-center shadow-sm"}>
                <span className={"material-symbols-outlined text-[42px]"} aria-hidden={"true"}>{"check_circle"}</span>
              </span>
              <div className={"flex flex-col gap-gutter-xs max-w-md"}>
                <span className={"self-center px-3 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"} data-i18n={"badgeUsedNow"}>{"Ticket Status Updated to Used"}</span>
                <h2 className={"font-headline text-headline-md text-light-success"} data-i18n={"validTitle"}>{"Valid Ticket"}</h2>
                <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"validDesc"}>{" This ticket has been successfully verified. Its status is now Used and it cannot be scanned again. "}</p>
              </div>
              <div className={"w-full grid grid-cols-2 sm:grid-cols-4 gap-gutter-md bg-light-surface-variant/60 rounded-xl border border-light-outline-variant p-gutter-md text-start"}>
                <div className={"flex flex-col gap-0.5 col-span-2 sm:col-span-1"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"passengerNameLabel"}>{"Passenger Name"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"samplePassengerName"}>{"Layla Al-Rashid"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"ticketRefLabel"}>{"Ticket Reference"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"}>{"MSR-TKT-101"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"seatNumberLabel"}>{"Seat Number"}</span>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"}>{"A1"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"verificationTimeLabel"}>{"Verification Time"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleVerificationTime"}>{"[Verification Time]"}</span>
                </div>
              </div>
              <a href={"/operator/scanner"} className={"w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-purple text-light-on-purple text-label-lg hover:bg-light-primary transition-colors shadow-sm"}>
                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
                <span data-i18n={"scanNextTicket"}>{"Scan Next Ticket"}</span>
              </a>
            </div>
            <div id={"resultUsed"} hidden={true} className={"result-panel flex flex-col items-center text-center gap-gutter-md"}>
              <span className={"w-20 h-20 rounded-full bg-amber-100 text-amber-800 border border-amber-200 flex items-center justify-center shadow-sm"}>
                <span className={"material-symbols-outlined text-[42px]"} aria-hidden={"true"}>{"warning"}</span>
              </span>
              <div className={"flex flex-col gap-gutter-xs max-w-md"}>
                <span className={"self-center px-3 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-label-sm"} data-i18n={"badgeRejected"}>{"Rejected"}</span>
                <h2 className={"font-headline text-headline-md text-amber-800"} data-i18n={"usedTitle"}>{"Already Used"}</h2>
                <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"usedDesc"}>{" This ticket was successfully scanned previously and cannot be accepted again. "}</p>
              </div>
              <div className={"w-full grid grid-cols-1 sm:grid-cols-2 gap-gutter-md bg-amber-50 rounded-xl border border-amber-200 p-gutter-md text-start"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-amber-800"} data-i18n={"ticketRefLabel"}>{"Ticket Reference"}</span>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"}>{"MSR-TKT-102"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-amber-800"} data-i18n={"prevVerificationLabel"}>{"Previous Verification"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"prevVerificationTime"}>{"[Previous Scan Time]"}</span>
                </div>
              </div>
              <a href={"/operator/scanner"} className={"w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-purple transition-colors shadow-sm"}>
                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
                <span data-i18n={"scanNextTicket"}>{"Scan Next Ticket"}</span>
              </a>
            </div>
            <div id={"resultInvalid"} hidden={true} className={"result-panel flex flex-col items-center text-center gap-gutter-md"}>
              <span className={"w-20 h-20 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center shadow-sm"}>
                <span className={"material-symbols-outlined text-[42px]"} aria-hidden={"true"}>{"cancel"}</span>
              </span>
              <div className={"flex flex-col gap-gutter-xs max-w-md"}>
                <span className={"self-center px-3 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"} data-i18n={"badgeRejected"}>{"Rejected"}</span>
                <h2 className={"font-headline text-headline-md text-light-error"} data-i18n={"invalidTitle"}>{"Invalid Ticket"}</h2>
                <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"invalidDesc"}>{" The ticket could not be verified. "}</p>
              </div>
              <a href={"/operator/scanner"} className={"w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-purple transition-colors shadow-sm"}>
                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
                <span data-i18n={"scanNextTicket"}>{"Scan Next Ticket"}</span>
              </a>
            </div>
            <div id={"resultExpired"} hidden={true} className={"result-panel flex flex-col items-center text-center gap-gutter-md"}>
              <span className={"w-20 h-20 rounded-full bg-amber-100 text-amber-800 border border-amber-200 flex items-center justify-center shadow-sm"}>
                <span className={"material-symbols-outlined text-[42px]"} aria-hidden={"true"}>{"event_busy"}</span>
              </span>
              <div className={"flex flex-col gap-gutter-xs max-w-md"}>
                <span className={"self-center px-3 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-label-sm"} data-i18n={"badgeRejected"}>{"Rejected"}</span>
                <h2 className={"font-headline text-headline-md text-amber-800"} data-i18n={"expiredTitle"}>{"Expired"}</h2>
                <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"expiredDesc"}>{" This ticket is outside its permitted validation period. "}</p>
              </div>
              <div className={"w-full grid grid-cols-1 sm:grid-cols-2 gap-gutter-md bg-amber-50 rounded-xl border border-amber-200 p-gutter-md text-start"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-amber-800"} data-i18n={"ticketRefLabel"}>{"Ticket Reference"}</span>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"}>{"MSR-TKT-089"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-amber-800"} data-i18n={"expiredStatusLabel"}>{"Validation Window"}</span>
                  <span className={"text-body-md text-light-primary"} data-i18n={"expiredStatusVal"}>{"Expired"}</span>
                </div>
              </div>
              <a href={"/operator/scanner"} className={"w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-purple transition-colors shadow-sm"}>
                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
                <span data-i18n={"scanNextTicket"}>{"Scan Next Ticket"}</span>
              </a>
            </div>
            <div id={"resultCancelled"} hidden={true} className={"result-panel flex flex-col items-center text-center gap-gutter-md"}>
              <span className={"w-20 h-20 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center shadow-sm"}>
                <span className={"material-symbols-outlined text-[42px]"} aria-hidden={"true"}>{"block"}</span>
              </span>
              <div className={"flex flex-col gap-gutter-xs max-w-md"}>
                <span className={"self-center px-3 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"} data-i18n={"badgeRejected"}>{"Rejected"}</span>
                <h2 className={"font-headline text-headline-md text-light-error"} data-i18n={"cancelledTitle"}>{"Cancelled"}</h2>
                <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"cancelledDesc"}>{" This ticket has been cancelled and cannot be accepted. "}</p>
              </div>
              <div className={"w-full grid grid-cols-1 sm:grid-cols-2 gap-gutter-md bg-light-error-container/40 rounded-xl border border-light-error/20 p-gutter-md text-start"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-error"} data-i18n={"ticketRefLabel"}>{"Ticket Reference"}</span>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"}>{"MSR-TKT-105"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-error"} data-i18n={"cancelledStatusLabel"}>{"Ticket Status"}</span>
                  <span className={"text-body-md text-light-primary"} data-i18n={"cancelledStatusVal"}>{"Cancelled"}</span>
                </div>
              </div>
              <a href={"/operator/scanner"} className={"w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-purple transition-colors shadow-sm"}>
                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
                <span data-i18n={"scanNextTicket"}>{"Scan Next Ticket"}</span>
              </a>
            </div>
            <div id={"resultWrongTrip"} hidden={true} className={"result-panel flex flex-col items-center text-center gap-gutter-md"}>
              <span className={"w-20 h-20 rounded-full bg-amber-100 text-amber-800 border border-amber-200 flex items-center justify-center shadow-sm"}>
                <span className={"material-symbols-outlined text-[42px]"} aria-hidden={"true"}>{"alt_route"}</span>
              </span>
              <div className={"flex flex-col gap-gutter-xs max-w-md"}>
                <span className={"self-center px-3 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-label-sm"} data-i18n={"badgeRejected"}>{"Rejected"}</span>
                <h2 className={"font-headline text-headline-md text-amber-800"} data-i18n={"wrongTripTitle"}>{"Wrong Trip"}</h2>
                <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"wrongTripDesc"}>{" This ticket does not belong to the currently selected trip. "}</p>
              </div>
              <div className={"w-full grid grid-cols-1 sm:grid-cols-2 gap-gutter-md bg-amber-50 rounded-xl border border-amber-200 p-gutter-md text-start"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-amber-800"} data-i18n={"selectedTripLabel"}>{"Selected Trip"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"selectedTripVal"}>{"[Trip Ref A] · [Route Name A]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-amber-800"} data-i18n={"ticketTripLabel"}>{"Ticket's Associated Trip"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"ticketTripVal"}>{"[Trip Ref B] · [Route Name B]"}</span>
                </div>
              </div>
              <a href={"/operator/scanner"} className={"w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-purple transition-colors shadow-sm"}>
                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
                <span data-i18n={"scanNextTicket"}>{"Scan Next Ticket"}</span>
              </a>
            </div>
            <div id={"resultUnauthorized"} hidden={true} className={"result-panel flex flex-col items-center text-center gap-gutter-md"}>
              <span className={"w-20 h-20 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center shadow-sm"}>
                <span className={"material-symbols-outlined text-[42px]"} aria-hidden={"true"}>{"gpp_bad"}</span>
              </span>
              <div className={"flex flex-col gap-gutter-xs max-w-md"}>
                <span className={"self-center px-3 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"} data-i18n={"badgeUnauthorized"}>{"Unauthorized Operator"}</span>
                <h2 className={"font-headline text-headline-md text-light-error"} data-i18n={"unauthorizedTitle"}>{"Access Denied"}</h2>
                <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"unauthorizedDesc"}>{" The current operator is not authorized to validate tickets for this trip. "}</p>
              </div>
              <a href={"/operator/trips"} className={"w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-purple transition-colors shadow-sm"}>
                <span className={"material-symbols-outlined text-[20px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_back"}</span>
                <span data-i18n={"backToTripsBtn"}>{"Back to My Assigned Trips"}</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
    <footer className={"bg-light-surface border-t border-light-outline-variant relative z-10"}>
      <div className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-label-sm text-light-on-surface-variant"}>
        <span data-i18n={"footerCopy"}>{"© 2026 MASAR. Operator Portal — University Bus Operations."}</span>
        <div className={"flex items-center gap-gutter-md"}>
          <a href={"/privacy"} className={"hover:text-light-primary transition-colors"} data-i18n={"footerPrivacy"}>{"Privacy Policy"}</a>
          <a href={"/about"} className={"hover:text-light-primary transition-colors"} data-i18n={"footerSupport"}>{"Support"}</a>
        </div>
      </div>
    </footer>
  </div>
</div>
  </PageFrame>;
}
