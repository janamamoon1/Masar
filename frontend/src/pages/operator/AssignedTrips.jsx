import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/AssignedTrips.js';
import PortalSidebar from '../../components/layout/PortalSidebar.jsx';
import asset0 from '../../assets/stitch/masar-logo.png';
import asset1 from '../../assets/stitch/my-assigned-trips-illustration.png';

// Visual structure converted from the team's approved Stitch export.
export default function AssignedTrips() {
  return <PageFrame init={init} title={"My Assigned Trips — MASAR Operator Portal"} section="operator">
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
            <span className={"font-title text-title-md text-light-primary"} data-i18n={"topBarTitle"}>{"My Assigned Trips"}</span>
            <span className={"px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"operatorPortalLabel"}>{"Operator Portal"}</span>
          </div>
        </div>
        <div className={"flex items-center gap-1.5 sm:gap-gutter-sm"}>
          <div className={"hidden sm:inline-flex items-center gap-0.5 p-0.5 rounded-full bg-light-surface-variant border border-light-outline-variant"} role={"group"} aria-label={"Preview Role (Demo Only)"} title={"Design preview only — actual role is determined by the backend"}>
            <span className={"hidden md:inline text-label-sm text-light-on-surface-variant ps-2.5 pe-1 whitespace-nowrap"} data-i18n={"previewRoleLabel"}>{"Preview Role:"}</span>
            <button type={"button"} data-role={"owner"} aria-pressed={"true"} className={"role-switch-btn px-2.5 py-1 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors"} data-i18n={"roleOwner"}>{"Bus Owner"}</button>
            <button type={"button"} data-role={"employee"} aria-pressed={"false"} className={"role-switch-btn px-2.5 py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors"} data-i18n={"roleEmployee"}>{"Driver"}</button>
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
          <a href={"/operator/dashboard"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navDashboard"}>{"Dashboard"}</a>
          <a href={"/operator/trips"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-purple bg-light-purple-container/60"} data-i18n={"navAssignedTrips"}>{"My Assigned Trips"}</a>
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
        <section className={"flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md"}>
          <div className={"flex flex-col gap-gutter-xs"}>
            <div className={"flex flex-wrap items-center gap-gutter-sm"}>
              <h1 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"pageTitle"}>{" My Assigned Trips "}</h1>
              <span id={"tripsSummaryPill"} className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm tabular-nums"}>
                <span id={"totalTripsCount"}>{"4"}</span>
                <span data-i18n={"totalTripsLabel"}>{"Assigned Trips"}</span>
              </span>
            </div>
            <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"pageSubtitle"}>{" View and manage the bus trips assigned to you. "}</p>
          </div>
        </section>
        <section aria-label={"Trip Filters and Search"} className={"flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md"}>
          <div className={"inline-flex flex-wrap items-center gap-gutter-xs bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant rounded-full p-1 self-start"}>
            <button type={"button"} data-filter={"all"} aria-pressed={"true"} className={"trip-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg bg-light-purple text-light-on-purple transition-colors whitespace-nowrap"} data-i18n={"filterAll"}>{" All Trips "}</button>
            <button type={"button"} data-filter={"upcoming"} aria-pressed={"false"} className={"trip-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"filterUpcoming"}>{" Upcoming "}</button>
            <button type={"button"} data-filter={"completed"} aria-pressed={"false"} className={"trip-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"filterCompleted"}>{" Completed "}</button>
            <button type={"button"} data-filter={"cancelled"} aria-pressed={"false"} className={"trip-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"filterCancelled"}>{" Cancelled "}</button>
          </div>
          <div className={"relative w-full sm:w-72"}>
            <span className={"material-symbols-outlined text-[18px] text-light-outline absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"} aria-hidden={"true"}>{"search"}</span>
            <input id={"tripSearchInput"} type={"search"} aria-label={"Search by Trip Reference or Route"} placeholder={"Search trip ref or route..."} data-i18n-placeholder={"searchPlaceholder"} className={"w-full min-h-11 ps-9 pe-3 py-2 rounded-full bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-purple focus:ring-1 focus:ring-light-purple"} />
          </div>
        </section>
        <div id={"tripsListContainer"} className={"grid grid-cols-1 lg:grid-cols-2 gap-gutter-md"}>
          <article data-trip-status={"upcoming"} className={"assigned-trip-card bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"}>
            <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
              <div className={"flex flex-col"}>
                <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"trip1Ref"}>{"[Trip Ref A]"}</span>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"sampleUniv"}>{"[University Campus Placeholder]"}</span>
              </div>
              <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
                <span className={"w-1.5 h-1.5 rounded-full bg-light-purple"}></span>
                <span data-i18n={"statusUpcoming"}>{"Upcoming"}</span>
              </span>
            </div>
            <div className={"grid grid-cols-2 sm:grid-cols-4 gap-gutter-md"}>
              <div className={"flex flex-col gap-0.5 col-span-2 sm:col-span-1"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Route"}</span>
                <span className={"font-title text-title-md text-light-primary"} data-i18n={"trip1Route"}>{"[Route Name A]"}</span>
              </div>
              <div className={"flex flex-col gap-0.5"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"dateLabel"}>{"Travel Date"}</span>
                <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleDate"}>{"[Travel Date]"}</span>
              </div>
              <div className={"flex flex-col gap-0.5"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"timeLabel"}>{"Departure"}</span>
                <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleTime"}>{"[Time]"}</span>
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
              <div className={"flex flex-wrap items-center gap-gutter-xs"}>
                <a href={"/operator/passengers?tripRef=Trip%20Ref%20A"} data-owner-only={"true"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container text-label-lg transition-colors"}>
                  <span data-i18n={"viewPassengersBtn"}>{"View Passengers"}</span>
                </a>
                <a href={"/operator/scanner?tripRef=%5BTrip%20Ref%20A%5D&route=%5BRoute%20Name%20A%5D"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-full bg-light-purple text-light-on-purple hover:bg-light-primary text-label-lg transition-colors"}>
                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
                  <span data-i18n={"scanTicketsBtn"}>{"Scan Tickets"}</span>
                </a>
              </div>
            </div>
          </article>
          <article data-trip-status={"upcoming"} className={"assigned-trip-card bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"}>
            <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
              <div className={"flex flex-col"}>
                <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"trip2Ref"}>{"[Trip Ref B]"}</span>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"sampleUniv"}>{"[University Campus Placeholder]"}</span>
              </div>
              <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
                <span className={"w-1.5 h-1.5 rounded-full bg-light-purple"}></span>
                <span data-i18n={"statusUpcoming"}>{"Upcoming"}</span>
              </span>
            </div>
            <div className={"grid grid-cols-2 sm:grid-cols-4 gap-gutter-md"}>
              <div className={"flex flex-col gap-0.5 col-span-2 sm:col-span-1"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Route"}</span>
                <span className={"font-title text-title-md text-light-primary"} data-i18n={"trip2Route"}>{"[Route Name B]"}</span>
              </div>
              <div className={"flex flex-col gap-0.5"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"dateLabel"}>{"Travel Date"}</span>
                <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleDate"}>{"[Travel Date]"}</span>
              </div>
              <div className={"flex flex-col gap-0.5"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"timeLabel"}>{"Departure"}</span>
                <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleTime"}>{"[Time]"}</span>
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
              <div className={"flex flex-wrap items-center gap-gutter-xs"}>
                <a href={"/operator/passengers?tripRef=Trip%20Ref%20B"} data-owner-only={"true"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container text-label-lg transition-colors"}>
                  <span data-i18n={"viewPassengersBtn"}>{"View Passengers"}</span>
                </a>
                <a href={"/operator/scanner?tripRef=%5BTrip%20Ref%20B%5D&route=%5BRoute%20Name%20B%5D"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-full bg-light-purple text-light-on-purple hover:bg-light-primary text-label-lg transition-colors"}>
                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
                  <span data-i18n={"scanTicketsBtn"}>{"Scan Tickets"}</span>
                </a>
              </div>
            </div>
          </article>
          <article data-trip-status={"completed"} className={"assigned-trip-card bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"}>
            <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
              <div className={"flex flex-col"}>
                <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"trip3Ref"}>{"[Trip Ref C]"}</span>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"sampleUniv"}>{"[University Campus Placeholder]"}</span>
              </div>
              <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"check_circle"}</span>
                <span data-i18n={"statusCompleted"}>{"Completed"}</span>
              </span>
            </div>
            <div className={"grid grid-cols-2 sm:grid-cols-4 gap-gutter-md"}>
              <div className={"flex flex-col gap-0.5 col-span-2 sm:col-span-1"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Route"}</span>
                <span className={"font-title text-title-md text-light-primary"} data-i18n={"trip3Route"}>{"[Route Name C]"}</span>
              </div>
              <div className={"flex flex-col gap-0.5"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"dateLabel"}>{"Travel Date"}</span>
                <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleDate"}>{"[Travel Date]"}</span>
              </div>
              <div className={"flex flex-col gap-0.5"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"timeLabel"}>{"Departure"}</span>
                <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleTime"}>{"[Time]"}</span>
              </div>
              <div className={"flex flex-col gap-0.5"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"busLabel"}>{"Assigned Bus"}</span>
                <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"trip3Bus"}>{"[Bus ID C]"}</span>
              </div>
            </div>
            <div className={"flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60"}>
              <div className={"flex items-center gap-1.5 text-body-md text-light-on-surface-variant"}>
                <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"groups"}</span>
                <span className={"font-semibold text-light-primary tabular-nums"} data-i18n={"trip3PassengersCount"}>{"45 / 45 Passengers"}</span>
              </div>
              <div className={"flex flex-wrap items-center gap-gutter-xs"}>
                <a href={"/operator/passengers?tripRef=Trip%20Ref%20C"} data-owner-only={"true"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container text-label-lg transition-colors"}>
                  <span data-i18n={"viewPassengersBtn"}>{"View Passengers"}</span>
                </a>
                <a href={"/operator/history?trip=trip-c"} data-owner-only={"true"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple text-label-lg transition-colors"}>
                  <span data-i18n={"viewHistoryBtn"}>{"View Validation History"}</span>
                </a>
              </div>
            </div>
          </article>
          <article data-trip-status={"cancelled"} className={"assigned-trip-card bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"}>
            <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
              <div className={"flex flex-col"}>
                <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"trip4Ref"}>{"[Trip Ref D]"}</span>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"sampleUniv"}>{"[University Campus Placeholder]"}</span>
              </div>
              <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"}>
                <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"cancel"}</span>
                <span data-i18n={"statusCancelled"}>{"Cancelled"}</span>
              </span>
            </div>
            <div className={"grid grid-cols-2 sm:grid-cols-4 gap-gutter-md"}>
              <div className={"flex flex-col gap-0.5 col-span-2 sm:col-span-1"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Route"}</span>
                <span className={"font-title text-title-md text-light-primary"} data-i18n={"trip4Route"}>{"[Route Name D]"}</span>
              </div>
              <div className={"flex flex-col gap-0.5"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"dateLabel"}>{"Travel Date"}</span>
                <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleDate"}>{"[Travel Date]"}</span>
              </div>
              <div className={"flex flex-col gap-0.5"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"timeLabel"}>{"Departure"}</span>
                <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"sampleTime"}>{"[Time]"}</span>
              </div>
              <div className={"flex flex-col gap-0.5"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"busLabel"}>{"Assigned Bus"}</span>
                <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"trip4Bus"}>{"[Bus ID D]"}</span>
              </div>
            </div>
            <div className={"flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60"}>
              <div className={"flex items-center gap-1.5 text-body-md text-light-on-surface-variant"}>
                <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"groups"}</span>
                <span className={"font-semibold text-light-primary tabular-nums"} data-i18n={"trip4PassengersCount"}>{"17 / 45 Passengers"}</span>
              </div>
              <div className={"flex flex-wrap items-center gap-gutter-xs"}>
                <a href={"/operator/passengers?tripRef=Trip%20Ref%20D"} data-owner-only={"true"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container text-label-lg transition-colors"}>
                  <span data-i18n={"viewPassengersBtn"}>{"View Passengers"}</span>
                </a>
              </div>
            </div>
          </article>
        </div>
        <div id={"emptyTripsState"} hidden={true} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md max-w-lg mx-auto"}>
          <div className={"w-16 h-16 rounded-full bg-light-purple-container text-light-purple flex items-center justify-center"}>
            <span className={"material-symbols-outlined text-[32px]"} aria-hidden={"true"}>{"directions_bus"}</span>
          </div>
          <div className={"flex flex-col gap-gutter-xs"}>
            <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"emptyTitle"}>{"No Assigned Trips"}</h2>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"emptyDesc"}>{" You currently have no bus trips assigned to your account. "}</p>
          </div>
          <a href={"/operator/dashboard"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-purple text-light-on-purple hover:bg-light-primary transition-colors"}>
            <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"dashboard"}</span>
            <span className={"text-label-lg"} data-i18n={"backToDashboardBtn"}>{"Back to Dashboard"}</span>
          </a>
        </div>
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
