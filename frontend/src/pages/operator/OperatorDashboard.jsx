import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/OperatorDashboard.js';
import PortalSidebar from '../../components/layout/PortalSidebar.jsx';
import asset0 from '../../assets/stitch/masar-logo.png';
import asset1 from '../../assets/stitch/operator-dashboard-illustration.png';

// Visual structure converted from the team's approved Stitch export.
export default function OperatorDashboard() {
  return <PageFrame init={init} title={"Operator Dashboard — MASAR"} section="operator">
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
            <span className={"font-title text-title-md text-light-primary"} data-i18n={"topBarTitle"}>{"Operator Dashboard"}</span>
            <span className={"px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"operatorPortalLabel"}>{"Operator Portal"}</span>
          </div>
        </div>
        <div className={"flex items-center gap-1.5 sm:gap-gutter-sm"}>
          <div className={"inline-flex items-center rounded-full bg-light-background border border-light-outline-variant p-0.5"} role={"group"} aria-label={"Preview Role (Demo Only)"} title={"Design preview only — actual role is determined by the backend"}>
            <span className={"hidden md:inline text-label-sm text-light-on-surface-variant ps-2.5 pe-1.5 whitespace-nowrap"} data-i18n={"previewRoleLabel"}>{"Preview Role:"}</span>
            <button type={"button"} data-role={"owner"} aria-pressed={"true"} className={"role-switch-btn px-2.5 py-1 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors whitespace-nowrap"} data-i18n={"roleOwner"}>{"Bus Owner"}</button>
            <button type={"button"} data-role={"employee"} aria-pressed={"false"} className={"role-switch-btn px-2.5 py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"roleEmployee"}>{"Driver"}</button>
          </div>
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
          <a href={"/operator/dashboard"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-purple bg-light-purple-container/60"} data-i18n={"navDashboard"}>{"Dashboard"}</a>
          <a href={"/operator/trips"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navAssignedTrips"}>{"My Assigned Trips"}</a>
          <a href={"/operator/passengers"} data-owner-only={"true"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navPassengerLists"}>{"Passenger Lists"}</a>
          <a href={"/operator/scanner"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navQrScanner"}>{"QR Scanner"}</a>
          <a href={"/operator/history"} data-owner-only={"true"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navValidationHistory"}>{"Validation History"}</a>
          <a href={"/"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-error hover:bg-light-error-container"} data-i18n={"signOut"}>{"Sign Out"}</a>
        </nav>
      </div>
    </header>
    <main className={"relative flex-1 overflow-hidden"}>
      <div aria-hidden={"true"} className={"pointer-events-none select-none absolute inset-0 z-0"}>
        <img src={asset1} alt={""} className={"w-full h-full object-cover object-right rtl:scale-x-[-1] opacity-90"} />
        <div className={"absolute inset-0 bg-gradient-to-r from-light-background/95 via-light-background/80 to-light-background/45 rtl:bg-gradient-to-l"}></div>
      </div>
      <div className={"relative z-10 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl"}>
        <section className={"flex flex-col md:flex-row md:items-end justify-between gap-gutter-md"}>
          <div className={"flex flex-col gap-gutter-xs"}>
            <span className={"text-label-sm text-light-purple uppercase tracking-wider"} data-i18n={"operatorPortalLabel"}>{" Operator Portal "}</span>
            <h1 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"welcomeHeading"}>{" Welcome back, [Operator Name]! "}</h1>
            <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"welcomeSubtitle"}>{" Manage your assigned bus trips and verify passenger tickets easily. "}</p>
          </div>
          <div className={"inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant text-label-lg text-light-primary self-start md:self-auto shrink-0"}>
            <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"calendar_today"}</span>
            <span data-i18n={"currentDate"} className={"tabular-nums"}>{"Friday, Dec 25, 2026"}</span>
          </div>
        </section>
        <section aria-label={"Overview Statistics"} className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md"}>
          <div className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-md"}>
            <div className={"flex flex-col gap-1"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statAssignedTrips"}>{"Assigned Trips"}</span>
              <span className={"font-headline text-headline-md text-light-primary tabular-nums"}>{"4"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statAssignedTripsDesc"}>{"Trips assigned to you"}</span>
            </div>
            <div className={"w-11 h-11 rounded-lg bg-light-purple-container text-light-purple flex items-center justify-center shrink-0"}>
              <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>{"directions_bus"}</span>
            </div>
          </div>
          <div className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-md"}>
            <div className={"flex flex-col gap-1"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statTotalPassengers"}>{"Total Passengers"}</span>
              <span className={"font-headline text-headline-md text-light-primary tabular-nums"}>{"142"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statTotalPassengersDesc"}>{"On your assigned trips"}</span>
            </div>
            <div className={"w-11 h-11 rounded-lg bg-light-primary-container text-light-primary flex items-center justify-center shrink-0"}>
              <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>{"groups"}</span>
            </div>
          </div>
          <div className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-md"}>
            <div className={"flex flex-col gap-1"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statVerifiedTickets"}>{"Verified Tickets"}</span>
              <span className={"font-headline text-headline-md text-light-success tabular-nums"}>{"118"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statVerifiedTicketsDesc"}>{"Successful validations only"}</span>
            </div>
            <div className={"w-11 h-11 rounded-lg bg-light-success-container text-light-on-success-container flex items-center justify-center shrink-0"}>
              <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>{"verified"}</span>
            </div>
          </div>
          <div className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-md"}>
            <div className={"flex flex-col gap-1"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statPending"}>{"Pending Verification"}</span>
              <span className={"font-headline text-headline-md text-light-purple tabular-nums"}>{"24"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statPendingDesc"}>{"Not yet successfully scanned"}</span>
            </div>
            <div className={"w-11 h-11 rounded-lg bg-light-purple-container text-light-purple flex items-center justify-center shrink-0"}>
              <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>{"pending_actions"}</span>
            </div>
          </div>
        </section>
        <section id={"quick-actions"} aria-label={"Quick Actions"} className={"flex flex-wrap items-center gap-gutter-sm"}>
          <a href={"/operator/scanner"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-purple text-light-on-purple hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple text-label-lg transition-colors shadow-sm"}>
            <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
            <span data-i18n={"actionScanQr"}>{"Scan QR Ticket"}</span>
          </a>
          <a href={"/operator/trips"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-surface/95 text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple text-label-lg transition-colors"}>
            <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"directions_bus"}</span>
            <span data-i18n={"actionViewTrips"}>{"View Assigned Trips"}</span>
          </a>
          <a href={"/operator/history"} data-owner-only={"true"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-surface/95 text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple text-label-lg transition-colors"}>
            <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"fact_check"}</span>
            <span data-i18n={"actionValidationHistory"}>{"Validation History"}</span>
          </a>
        </section>
        <section id={"assigned-trips"} aria-labelledby={"assignedTripsHeading"} className={"flex flex-col gap-gutter-md"}>
          <div className={"flex items-center justify-between gap-gutter-sm"}>
            <h2 id={"assignedTripsHeading"} className={"font-title text-title-lg text-light-primary"} data-i18n={"assignedTripsHeading"}>{" My Assigned Trips "}</h2>
          </div>
          <div className={"grid grid-cols-1 lg:grid-cols-2 gap-gutter-md"}>
            <article className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"}>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"trip1Ref"}>{"[Trip Ref A]"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"sampleUniv"}>{"[University Campus Placeholder]"}</span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                  <span className={"w-1.5 h-1.5 rounded-full bg-light-success"}></span>
                  <span data-i18n={"statusBoarding"}>{"Boarding"}</span>
                </span>
              </div>
              <div className={"grid grid-cols-2 sm:grid-cols-3 gap-gutter-md"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Route / Destination"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"trip1Route"}>{"[Route Name A]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"dateTimeLabel"}>{"Date & Departure"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleDateTime"}>{"[Travel Date] · [Time]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"busLabel"}>{"Assigned Bus"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"trip1Bus"}>{"[Bus ID A]"}</span>
                </div>
              </div>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60"}>
                <div className={"flex items-center gap-1.5 text-body-md text-light-on-surface-variant"}>
                  <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"groups"}</span>
                  <span className={"font-semibold text-light-primary tabular-nums"} data-i18n={"trip1PassengersCount"}>{"38 / 45 Passengers"}</span>
                </div>
                <div className={"flex items-center gap-gutter-xs"}>
                  <a href={"/operator/passengers"} data-owner-only={"true"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple text-label-lg transition-colors"}>
                    <span data-i18n={"viewPassengersBtn"}>{"View Passengers"}</span>
                    <span className={"material-symbols-outlined text-[16px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                  </a>
                  <a href={"/operator/scanner?trip=trip-1"} data-employee-only={"true"} hidden={true} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-full bg-light-purple text-light-on-purple hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple text-label-lg transition-colors"}>
                    <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
                    <span data-i18n={"scanTicketsBtn"}>{"Scan Tickets"}</span>
                  </a>
                </div>
              </div>
            </article>
            <article className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"}>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"trip2Ref"}>{"[Trip Ref B]"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"sampleUniv"}>{"[University Campus Placeholder]"}</span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
                  <span className={"w-1.5 h-1.5 rounded-full bg-light-purple"}></span>
                  <span data-i18n={"statusScheduled"}>{"Scheduled"}</span>
                </span>
              </div>
              <div className={"grid grid-cols-2 sm:grid-cols-3 gap-gutter-md"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Route / Destination"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"trip2Route"}>{"[Route Name B]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"dateTimeLabel"}>{"Date & Departure"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleDateTime"}>{"[Travel Date] · [Time]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"busLabel"}>{"Assigned Bus"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"trip2Bus"}>{"[Bus ID B]"}</span>
                </div>
              </div>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60"}>
                <div className={"flex items-center gap-1.5 text-body-md text-light-on-surface-variant"}>
                  <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"groups"}</span>
                  <span className={"font-semibold text-light-primary tabular-nums"} data-i18n={"trip2PassengersCount"}>{"42 / 45 Passengers"}</span>
                </div>
                <div className={"flex items-center gap-gutter-xs"}>
                  <a href={"/operator/passengers"} data-owner-only={"true"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple text-label-lg transition-colors"}>
                    <span data-i18n={"viewPassengersBtn"}>{"View Passengers"}</span>
                    <span className={"material-symbols-outlined text-[16px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                  </a>
                  <a href={"/operator/scanner?trip=trip-2"} data-employee-only={"true"} hidden={true} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-full bg-light-purple text-light-on-purple hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple text-label-lg transition-colors"}>
                    <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
                    <span data-i18n={"scanTicketsBtn"}>{"Scan Tickets"}</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section id={"validation-activity"} aria-labelledby={"validationHeading"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"}>
          <h2 id={"validationHeading"} className={"font-title text-title-lg text-light-primary pb-gutter-sm border-b border-light-outline-variant"} data-i18n={"validationHeading"}>{" Recent Validation Activity "}</h2>
          <div data-owner-only={"true"} className={"flex flex-col gap-gutter-xs"}>
            <div className={"hidden sm:grid sm:grid-cols-4 gap-gutter-md pb-2 border-b border-light-outline-variant text-label-sm text-light-on-surface-variant"}>
              <span data-i18n={"colTicketRef"}>{"Ticket Reference"}</span>
              <span data-i18n={"colTripRef"}>{"Trip Reference"}</span>
              <span data-i18n={"colValidationTime"}>{"Validation Date & Time"}</span>
              <span data-i18n={"colResult"}>{"Validation Result"}</span>
            </div>
            <div className={"divide-y divide-light-outline-variant/60 text-body-md"}>
              <div className={"grid grid-cols-1 sm:grid-cols-4 items-start sm:items-center gap-gutter-xs sm:gap-gutter-md py-3"}>
                <span className={"font-title text-light-primary tabular-nums"} data-i18n={"val1Ticket"}>{"[Ticket Ref 101]"}</span>
                <span className={"text-light-on-surface-variant tabular-nums"} data-i18n={"trip1Ref"}>{"[Trip Ref A]"}</span>
                <span className={"text-light-on-surface-variant tabular-nums"} data-i18n={"sampleValTime"}>{"[Date] · [Time]"}</span>
                <div>
                  <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                    <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"check_circle"}</span>
                    <span data-i18n={"resultVerified"}>{"Successful Verification"}</span>
                  </span>
                </div>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-4 items-start sm:items-center gap-gutter-xs sm:gap-gutter-md py-3"}>
                <span className={"font-title text-light-primary tabular-nums"} data-i18n={"val2Ticket"}>{"[Ticket Ref 102]"}</span>
                <span className={"text-light-on-surface-variant tabular-nums"} data-i18n={"trip1Ref"}>{"[Trip Ref A]"}</span>
                <span className={"text-light-on-surface-variant tabular-nums"} data-i18n={"sampleValTime"}>{"[Date] · [Time]"}</span>
                <div>
                  <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                    <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"check_circle"}</span>
                    <span data-i18n={"resultVerified"}>{"Successful Verification"}</span>
                  </span>
                </div>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-4 items-start sm:items-center gap-gutter-xs sm:gap-gutter-md py-3"}>
                <span className={"font-title text-light-primary tabular-nums"} data-i18n={"val3Ticket"}>{"[Ticket Ref 103]"}</span>
                <span className={"text-light-on-surface-variant tabular-nums"} data-i18n={"trip2Ref"}>{"[Trip Ref B]"}</span>
                <span className={"text-light-on-surface-variant tabular-nums"} data-i18n={"sampleValTime"}>{"[Date] · [Time]"}</span>
                <div>
                  <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"}>
                    <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"error"}</span>
                    <span data-i18n={"resultInvalid"}>{"Rejected"}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div data-employee-only={"true"} hidden={true} className={"flex items-center gap-gutter-sm p-gutter-md rounded-lg bg-light-error-container/50 border border-light-error/30 text-light-on-error-container"}>
            <span className={"material-symbols-outlined text-[20px] shrink-0"} aria-hidden={"true"}>{"gpp_bad"}</span>
            <span className={"text-body-md"} data-i18n={"validationRestrictedNote"}>{"Access Denied — Full validation history is restricted to authorized Bus Owners."}</span>
          </div>
        </section>
      </div>
    </main>
    <footer className={"border-t border-light-outline-variant bg-light-surface mt-auto relative z-20"}>
      <div className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-label-sm text-light-on-surface-variant"}>
        <span data-i18n={"footerCopy"}>{"© 2026 MASAR. Operator Portal — University Bus Operations."}</span>
        <div className={"flex items-center gap-gutter-md"}>
          <a href={"/privacy#privacy-policy"} className={"hover:text-light-purple transition-colors"} data-i18n={"privacyLink"}>{"Privacy Policy"}</a>
          <a href={"/about#contact-us"} className={"hover:text-light-purple transition-colors"} data-i18n={"helpLink"}>{"Support"}</a>
        </div>
      </div>
    </footer>
  </div>
</div>
  </PageFrame>;
}
