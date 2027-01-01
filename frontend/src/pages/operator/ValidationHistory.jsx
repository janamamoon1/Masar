import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/ValidationHistory.js';
import PortalSidebar from '../../components/layout/PortalSidebar.jsx';
import asset0 from '../../assets/stitch/masar-logo.png';
import asset1 from '../../assets/stitch/validation-history-illustration.png';

// Visual structure converted from the team's approved Stitch export.
export default function ValidationHistory() {
  return <PageFrame init={init} title={"Validation History — MASAR Operator Portal"} section="operator">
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
            <span className={"font-title text-title-md text-light-primary"} data-i18n={"topBarTitle"}>{"Validation History"}</span>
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
          <a href={"/operator/trips"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navAssignedTrips"}>{"My Assigned Trips"}</a>
          <a href={"/operator/passengers"} data-owner-only={"true"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navPassengerLists"}>{"Passenger Lists"}</a>
          <a href={"/operator/scanner"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navQrScanner"}>{"QR Scanner"}</a>
          <a href={"/operator/history"} data-owner-only={"true"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-purple bg-light-purple-container/60"} data-i18n={"navValidationHistory"}>{"Validation History"}</a>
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
        <section className={"flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md"}>
          <div className={"flex flex-col gap-gutter-xs"}>
            <div className={"flex flex-wrap items-center gap-gutter-sm"}>
              <h1 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"pageTitle"}>{" Validation History "}</h1>
              <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
                <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"lock"}</span>
                <span data-i18n={"readOnlyBadge"}>{"Assigned Trips · Read-Only"}</span>
              </span>
            </div>
            <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"pageSubtitle"}>{" Review QR ticket scanning records and validation results for your assigned trips. "}</p>
          </div>
        </section>
        <section id={"accessDeniedSection"} hidden={true} aria-live={"polite"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-error/30 p-gutter-xl text-center flex flex-col items-center justify-center gap-gutter-md shadow-sm"}>
          <span className={"w-16 h-16 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center"}>
            <span className={"material-symbols-outlined text-[32px]"} aria-hidden={"true"}>{"gpp_bad"}</span>
          </span>
          <div className={"flex flex-col gap-gutter-xs max-w-md"}>
            <h2 className={"font-headline text-headline-md text-light-error"} data-i18n={"accessDeniedTitle"}>{"Access Denied"}</h2>
            <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"accessDeniedDesc"}>{" Validation History is restricted to authorized Bus Owners. Employees can scan tickets for their assigned trips using the QR Scanner. "}</p>
          </div>
          <a href={"/operator/scanner"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-purple transition-colors shadow-sm"}>
            <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
            <span data-i18n={"goToScannerBtn"}>{"Open QR Scanner"}</span>
          </a>
        </section>
        <section data-owner-only={"true"} aria-label={"Validation Summary Statistics"} className={"grid grid-cols-2 lg:grid-cols-4 gap-gutter-md"}>
          <article className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-md shadow-sm flex items-center justify-between gap-gutter-sm"}>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statTotalScans"}>{"Total Scans"}</span>
              <span className={"font-headline text-headline-md text-light-primary tabular-nums"}>{"128"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statTotalScansDesc"}>{"All scan attempts"}</span>
            </div>
            <span className={"w-11 h-11 rounded-full bg-light-purple-container text-light-purple flex items-center justify-center shrink-0"}>
              <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
            </span>
          </article>
          <article className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-md shadow-sm flex items-center justify-between gap-gutter-sm"}>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statSuccess"}>{"Successful Validations"}</span>
              <span className={"font-headline text-headline-md text-light-success tabular-nums"}>{"114"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statSuccessDesc"}>{"Accepted on first scan"}</span>
            </div>
            <span className={"w-11 h-11 rounded-full bg-light-success-container text-light-on-success-container flex items-center justify-center shrink-0"}>
              <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>{"check_circle"}</span>
            </span>
          </article>
          <article className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-md shadow-sm flex items-center justify-between gap-gutter-sm"}>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statAlreadyUsed"}>{"Already Used Tickets"}</span>
              <span className={"font-headline text-headline-md text-amber-700 tabular-nums"}>{"6"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statAlreadyUsedDesc"}>{"Duplicate scan attempts"}</span>
            </div>
            <span className={"w-11 h-11 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0"}>
              <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>{"warning"}</span>
            </span>
          </article>
          <article className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-md shadow-sm flex items-center justify-between gap-gutter-sm"}>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statFailed"}>{"Failed Validations"}</span>
              <span className={"font-headline text-headline-md text-light-error tabular-nums"}>{"8"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statFailedDesc"}>{"Other rejected outcomes"}</span>
            </div>
            <span className={"w-11 h-11 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center shrink-0"}>
              <span className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>{"cancel"}</span>
            </span>
          </article>
        </section>
        <section id={"historyFiltersSection"} data-owner-only={"true"} aria-label={"Validation History Filters"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-md shadow-sm flex flex-col gap-gutter-md"}>
          <div className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm"}>
            <div className={"flex flex-col gap-1"}>
              <label htmlFor={"tripFilterSelect"} className={"text-label-sm text-light-on-surface-variant"} data-i18n={"filterTripLabel"}>{"Assigned Trip"}</label>
              <select id={"tripFilterSelect"} className={"w-full min-h-11 rounded-lg bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-purple focus:ring-1 focus:ring-light-purple"}>
                <option value={"all"} data-i18n={"optAllTrips"}>{"All Assigned Trips"}</option>
                <option value={"trip-a"} data-i18n={"optTripA"}>{"[Trip Ref A] · [Route Name A]"}</option>
                <option value={"trip-b"} data-i18n={"optTripB"}>{"[Trip Ref B] · [Route Name B]"}</option>
                <option value={"trip-c"} data-i18n={"optTripC"}>{"[Trip Ref C] · [Route Name C]"}</option>
              </select>
            </div>
            <div className={"flex flex-col gap-1"}>
              <label htmlFor={"dateFilterInput"} className={"text-label-sm text-light-on-surface-variant"} data-i18n={"filterDateLabel"}>{"Verification Date"}</label>
              <input id={"dateFilterInput"} type={"date"} className={"w-full min-h-11 rounded-lg bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-purple focus:ring-1 focus:ring-light-purple"} />
            </div>
            <div className={"flex flex-col gap-1"}>
              <label htmlFor={"statusFilterSelect"} className={"text-label-sm text-light-on-surface-variant"} data-i18n={"filterStatusLabel"}>{"Validation Status"}</label>
              <select id={"statusFilterSelect"} className={"w-full min-h-11 rounded-lg bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-purple focus:ring-1 focus:ring-light-purple"}>
                <option value={"all"} data-i18n={"optAllStatuses"}>{"All Statuses"}</option>
                <option value={"valid"} data-i18n={"statusValid"}>{"Valid"}</option>
                <option value={"already-used"} data-i18n={"statusAlreadyUsed"}>{"Already Used"}</option>
                <option value={"invalid"} data-i18n={"statusInvalid"}>{"Invalid"}</option>
                <option value={"expired"} data-i18n={"statusExpired"}>{"Expired"}</option>
                <option value={"cancelled"} data-i18n={"statusCancelled"}>{"Cancelled"}</option>
                <option value={"wrong-trip"} data-i18n={"statusWrongTrip"}>{"Wrong Trip"}</option>
                <option value={"unauthorized"} data-i18n={"statusUnauthorized"}>{"Unauthorized Operator"}</option>
              </select>
            </div>
            <div className={"flex flex-col gap-1"}>
              <label htmlFor={"historySearchInput"} className={"text-label-sm text-light-on-surface-variant"} data-i18n={"filterSearchLabel"}>{"Search Passenger or Ticket"}</label>
              <div className={"relative"}>
                <span className={"material-symbols-outlined text-[18px] text-light-outline absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"} aria-hidden={"true"}>{"search"}</span>
                <input id={"historySearchInput"} type={"search"} placeholder={"Name or ticket ref..."} data-i18n-placeholder={"searchPlaceholder"} className={"w-full min-h-11 ps-9 pe-3 rounded-lg bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-purple focus:ring-1 focus:ring-light-purple"} />
              </div>
            </div>
          </div>
          <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/60"}>
            <div className={"flex flex-wrap items-center gap-1.5"}>
              <button type={"button"} data-view-state={"records"} aria-pressed={"true"} className={"history-view-btn px-3 py-1 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors"} data-i18n={"viewRecords"}>{"Records"}</button>
              <button type={"button"} data-view-state={"loading"} aria-pressed={"false"} className={"history-view-btn px-3 py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors"} data-i18n={"viewLoading"}>{"Loading State"}</button>
              <button type={"button"} data-view-state={"error"} aria-pressed={"false"} className={"history-view-btn px-3 py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors"} data-i18n={"viewError"}>{"Error State"}</button>
              <button type={"button"} data-view-state={"empty"} aria-pressed={"false"} className={"history-view-btn px-3 py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors"} data-i18n={"viewEmpty"}>{"Empty State"}</button>
            </div>
            <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>
              <span id={"recordsShownCount"}>{"7"}</span>
              <span data-i18n={"recordsShownLabel"}>{"records shown"}</span>
            </span>
          </div>
        </section>
        <section id={"historyTableSection"} data-owner-only={"true"} aria-label={"Validation History Records"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant shadow-sm overflow-hidden"}>
          <div className={"hidden md:block overflow-x-auto"}>
            <table className={"w-full text-start border-collapse"}>
              <thead>
                <tr className={"border-b border-light-outline-variant bg-light-surface-variant/60"}>
                  <th scope={"col"} className={"px-gutter-md py-gutter-md text-start text-label-lg text-light-primary"} data-i18n={"colPassengerName"}>{"Passenger Name"}</th>
                  <th scope={"col"} className={"px-gutter-md py-gutter-md text-start text-label-lg text-light-primary"} data-i18n={"colTicketRef"}>{"Ticket Reference"}</th>
                  <th scope={"col"} className={"px-gutter-md py-gutter-md text-start text-label-lg text-light-primary"} data-i18n={"colSeatNumber"}>{"Seat Number"}</th>
                  <th scope={"col"} className={"px-gutter-md py-gutter-md text-start text-label-lg text-light-primary"} data-i18n={"colTripRoute"}>{"Trip / Route"}</th>
                  <th scope={"col"} className={"px-gutter-md py-gutter-md text-start text-label-lg text-light-primary"} data-i18n={"colDateTime"}>{"Verification Date & Time"}</th>
                  <th scope={"col"} className={"px-gutter-md py-gutter-md text-start text-label-lg text-light-primary"} data-i18n={"colStatus"}>{"Validation Status"}</th>
                  <th scope={"col"} className={"px-gutter-md py-gutter-md text-start text-label-lg text-light-primary"} data-i18n={"colRejectionReason"}>{"Rejection Reason"}</th>
                </tr>
              </thead>
              <tbody className={"divide-y divide-light-outline-variant/70"}>
                <tr data-trip={"trip-a"} data-status={"valid"} data-search={"layla al-rashid msr-tkt-101"} className={"history-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-md py-gutter-md text-body-md font-medium text-light-primary"} data-i18n={"p1Name"}>{"Layla Al-Rashid"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-101"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-primary tabular-nums"}>{"A1"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-primary"} data-i18n={"tripARoute"}>{"[Trip Ref A] · [Route Name A]"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"dt1"}>{"[Date · Time 1]"}</td>
                  <td className={"px-gutter-md py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                      <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"check_circle"}</span>
                      <span data-i18n={"statusValid"}>{"Valid"}</span>
                    </span>
                  </td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant"} data-i18n={"reasonNone"}>{"—"}</td>
                </tr>
                <tr data-trip={"trip-a"} data-status={"already-used"} data-search={"tariq al-harbi msr-tkt-102"} className={"history-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-md py-gutter-md text-body-md font-medium text-light-primary"} data-i18n={"p2Name"}>{"Tariq Al-Harbi"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-102"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-primary tabular-nums"}>{"A2"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-primary"} data-i18n={"tripARoute"}>{"[Trip Ref A] · [Route Name A]"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"dt2"}>{"[Date · Time 2]"}</td>
                  <td className={"px-gutter-md py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-label-sm"}>
                      <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"warning"}</span>
                      <span data-i18n={"statusAlreadyUsed"}>{"Already Used"}</span>
                    </span>
                  </td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant"} data-i18n={"reasonAlreadyUsed"}>{"Ticket already scanned earlier"}</td>
                </tr>
                <tr data-trip={"trip-a"} data-status={"invalid"} data-search={"unknown qr msr-tkt-000"} className={"history-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant"} data-i18n={"unrecognizedPassenger"}>{"[Unrecognized QR]"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-000"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant"}>{"—"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-primary"} data-i18n={"tripARoute"}>{"[Trip Ref A] · [Route Name A]"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"dt3"}>{"[Date · Time 3]"}</td>
                  <td className={"px-gutter-md py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"}>
                      <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"cancel"}</span>
                      <span data-i18n={"statusInvalid"}>{"Invalid"}</span>
                    </span>
                  </td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant"} data-i18n={"reasonInvalid"}>{"Unrecognized QR code"}</td>
                </tr>
                <tr data-trip={"trip-b"} data-status={"expired"} data-search={"ziad al-ghamdi msr-tkt-089"} className={"history-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-md py-gutter-md text-body-md font-medium text-light-primary"} data-i18n={"p4Name"}>{"Ziad Al-Ghamdi"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-089"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-primary tabular-nums"}>{"B2"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-primary"} data-i18n={"tripBRoute"}>{"[Trip Ref B] · [Route Name B]"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"dt4"}>{"[Date · Time 4]"}</td>
                  <td className={"px-gutter-md py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"}>
                      <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"event_busy"}</span>
                      <span data-i18n={"statusExpired"}>{"Expired"}</span>
                    </span>
                  </td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant"} data-i18n={"reasonExpired"}>{"Outside validation period"}</td>
                </tr>
                <tr data-trip={"trip-b"} data-status={"cancelled"} data-search={"huda al-shehri msr-tkt-105"} className={"history-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-md py-gutter-md text-body-md font-medium text-light-primary"} data-i18n={"p5Name"}>{"Huda Al-Shehri"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-105"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-primary tabular-nums"}>{"C1"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-primary"} data-i18n={"tripBRoute"}>{"[Trip Ref B] · [Route Name B]"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"dt5"}>{"[Date · Time 5]"}</td>
                  <td className={"px-gutter-md py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"}>
                      <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"block"}</span>
                      <span data-i18n={"statusCancelled"}>{"Cancelled"}</span>
                    </span>
                  </td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant"} data-i18n={"reasonCancelled"}>{"Ticket was cancelled"}</td>
                </tr>
                <tr data-trip={"trip-c"} data-status={"wrong-trip"} data-search={"faisal al-qahtani msr-tkt-106"} className={"history-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-md py-gutter-md text-body-md font-medium text-light-primary"} data-i18n={"p6Name"}>{"Faisal Al-Qahtani"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-106"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-primary tabular-nums"}>{"C3"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-primary"} data-i18n={"tripCRoute"}>{"[Trip Ref C] · [Route Name C]"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"dt6"}>{"[Date · Time 6]"}</td>
                  <td className={"px-gutter-md py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"}>
                      <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"alt_route"}</span>
                      <span data-i18n={"statusWrongTrip"}>{"Wrong Trip"}</span>
                    </span>
                  </td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant"} data-i18n={"reasonWrongTrip"}>{"Ticket belongs to another trip"}</td>
                </tr>
                <tr data-trip={"trip-c"} data-status={"unauthorized"} data-search={"maha al-otaibi msr-tkt-107"} className={"history-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-md py-gutter-md text-body-md font-medium text-light-primary"} data-i18n={"p3Name"}>{"Maha Al-Otaibi"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-107"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-primary tabular-nums"}>{"B1"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-primary"} data-i18n={"tripCRoute"}>{"[Trip Ref C] · [Route Name C]"}</td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"dt7"}>{"[Date · Time 7]"}</td>
                  <td className={"px-gutter-md py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"}>
                      <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"gpp_bad"}</span>
                      <span data-i18n={"statusUnauthorized"}>{"Unauthorized Operator"}</span>
                    </span>
                  </td>
                  <td className={"px-gutter-md py-gutter-md text-body-md text-light-on-surface-variant"} data-i18n={"reasonUnauthorized"}>{"Operator not assigned to trip"}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className={"md:hidden divide-y divide-light-outline-variant"}>
            <article data-trip={"trip-a"} data-status={"valid"} data-search={"layla al-rashid msr-tkt-101"} className={"history-mobile-card p-gutter-md flex flex-col gap-gutter-xs"}>
              <div className={"flex items-start justify-between gap-2"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"p1Name"}>{"Layla Al-Rashid"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-101 · "}
                    <span data-i18n={"colSeatNumber"}>{"Seat Number"}</span>
                    {": A1"}
                  </span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"} data-i18n={"statusValid"}>{"Valid"}</span>
              </div>
              <span className={"text-body-md text-light-primary"} data-i18n={"tripARoute"}>{"[Trip Ref A] · [Route Name A]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant tabular-nums"} data-i18n={"dt1"}>{"[Date · Time 1]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"}>
                <span className={"font-medium text-light-primary"} data-i18n={"colRejectionReason"}>{"Rejection Reason"}</span>
                {": "}
                <span data-i18n={"reasonNone"}>{"—"}</span>
              </span>
            </article>
            <article data-trip={"trip-a"} data-status={"already-used"} data-search={"tariq al-harbi msr-tkt-102"} className={"history-mobile-card p-gutter-md flex flex-col gap-gutter-xs"}>
              <div className={"flex items-start justify-between gap-2"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"p2Name"}>{"Tariq Al-Harbi"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-102 · "}
                    <span data-i18n={"colSeatNumber"}>{"Seat Number"}</span>
                    {": A2"}
                  </span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-label-sm"} data-i18n={"statusAlreadyUsed"}>{"Already Used"}</span>
              </div>
              <span className={"text-body-md text-light-primary"} data-i18n={"tripARoute"}>{"[Trip Ref A] · [Route Name A]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant tabular-nums"} data-i18n={"dt2"}>{"[Date · Time 2]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"}>
                <span className={"font-medium text-light-primary"} data-i18n={"colRejectionReason"}>{"Rejection Reason"}</span>
                {": "}
                <span data-i18n={"reasonAlreadyUsed"}>{"Ticket already scanned earlier"}</span>
              </span>
            </article>
            <article data-trip={"trip-a"} data-status={"invalid"} data-search={"unknown qr msr-tkt-000"} className={"history-mobile-card p-gutter-md flex flex-col gap-gutter-xs"}>
              <div className={"flex items-start justify-between gap-2"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-on-surface-variant"} data-i18n={"unrecognizedPassenger"}>{"[Unrecognized QR]"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-000"}</span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"} data-i18n={"statusInvalid"}>{"Invalid"}</span>
              </div>
              <span className={"text-body-md text-light-primary"} data-i18n={"tripARoute"}>{"[Trip Ref A] · [Route Name A]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant tabular-nums"} data-i18n={"dt3"}>{"[Date · Time 3]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"}>
                <span className={"font-medium text-light-primary"} data-i18n={"colRejectionReason"}>{"Rejection Reason"}</span>
                {": "}
                <span data-i18n={"reasonInvalid"}>{"Unrecognized QR code"}</span>
              </span>
            </article>
            <article data-trip={"trip-b"} data-status={"expired"} data-search={"ziad al-ghamdi msr-tkt-089"} className={"history-mobile-card p-gutter-md flex flex-col gap-gutter-xs"}>
              <div className={"flex items-start justify-between gap-2"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"p4Name"}>{"Ziad Al-Ghamdi"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-089 · "}
                    <span data-i18n={"colSeatNumber"}>{"Seat Number"}</span>
                    {": B2"}
                  </span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"} data-i18n={"statusExpired"}>{"Expired"}</span>
              </div>
              <span className={"text-body-md text-light-primary"} data-i18n={"tripBRoute"}>{"[Trip Ref B] · [Route Name B]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant tabular-nums"} data-i18n={"dt4"}>{"[Date · Time 4]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"}>
                <span className={"font-medium text-light-primary"} data-i18n={"colRejectionReason"}>{"Rejection Reason"}</span>
                {": "}
                <span data-i18n={"reasonExpired"}>{"Outside validation period"}</span>
              </span>
            </article>
            <article data-trip={"trip-b"} data-status={"cancelled"} data-search={"huda al-shehri msr-tkt-105"} className={"history-mobile-card p-gutter-md flex flex-col gap-gutter-xs"}>
              <div className={"flex items-start justify-between gap-2"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"p5Name"}>{"Huda Al-Shehri"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-105 · "}
                    <span data-i18n={"colSeatNumber"}>{"Seat Number"}</span>
                    {": C1"}
                  </span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"} data-i18n={"statusCancelled"}>{"Cancelled"}</span>
              </div>
              <span className={"text-body-md text-light-primary"} data-i18n={"tripBRoute"}>{"[Trip Ref B] · [Route Name B]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant tabular-nums"} data-i18n={"dt5"}>{"[Date · Time 5]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"}>
                <span className={"font-medium text-light-primary"} data-i18n={"colRejectionReason"}>{"Rejection Reason"}</span>
                {": "}
                <span data-i18n={"reasonCancelled"}>{"Ticket was cancelled"}</span>
              </span>
            </article>
            <article data-trip={"trip-c"} data-status={"wrong-trip"} data-search={"faisal al-qahtani msr-tkt-106"} className={"history-mobile-card p-gutter-md flex flex-col gap-gutter-xs"}>
              <div className={"flex items-start justify-between gap-2"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"p6Name"}>{"Faisal Al-Qahtani"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-106 · "}
                    <span data-i18n={"colSeatNumber"}>{"Seat Number"}</span>
                    {": C3"}
                  </span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"} data-i18n={"statusWrongTrip"}>{"Wrong Trip"}</span>
              </div>
              <span className={"text-body-md text-light-primary"} data-i18n={"tripCRoute"}>{"[Trip Ref C] · [Route Name C]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant tabular-nums"} data-i18n={"dt6"}>{"[Date · Time 6]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"}>
                <span className={"font-medium text-light-primary"} data-i18n={"colRejectionReason"}>{"Rejection Reason"}</span>
                {": "}
                <span data-i18n={"reasonWrongTrip"}>{"Ticket belongs to another trip"}</span>
              </span>
            </article>
            <article data-trip={"trip-c"} data-status={"unauthorized"} data-search={"maha al-otaibi msr-tkt-107"} className={"history-mobile-card p-gutter-md flex flex-col gap-gutter-xs"}>
              <div className={"flex items-start justify-between gap-2"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"p3Name"}>{"Maha Al-Otaibi"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-107 · "}
                    <span data-i18n={"colSeatNumber"}>{"Seat Number"}</span>
                    {": B1"}
                  </span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"} data-i18n={"statusUnauthorized"}>{"Unauthorized Operator"}</span>
              </div>
              <span className={"text-body-md text-light-primary"} data-i18n={"tripCRoute"}>{"[Trip Ref C] · [Route Name C]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant tabular-nums"} data-i18n={"dt7"}>{"[Date · Time 7]"}</span>
              <span className={"text-label-sm text-light-on-surface-variant"}>
                <span className={"font-medium text-light-primary"} data-i18n={"colRejectionReason"}>{"Rejection Reason"}</span>
                {": "}
                <span data-i18n={"reasonUnauthorized"}>{"Operator not assigned to trip"}</span>
              </span>
            </article>
          </div>
        </section>
        <section id={"historyLoadingSection"} hidden={true} aria-live={"polite"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center justify-center gap-gutter-sm shadow-sm"}>
          <span className={"w-14 h-14 rounded-full bg-light-purple-container text-light-purple flex items-center justify-center"}>
            <span className={"material-symbols-outlined text-[28px] animate-spin"} aria-hidden={"true"}>{"progress_activity"}</span>
          </span>
          <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"loadingTitle"}>{"Loading validation records..."}</h2>
          <p className={"text-body-md text-light-on-surface-variant max-w-md"} data-i18n={"loadingDesc"}>{"Retrieving QR ticket verification logs for your assigned trips."}</p>
        </section>
        <section id={"historyErrorSection"} hidden={true} aria-live={"polite"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center justify-center gap-gutter-sm shadow-sm"}>
          <span className={"w-14 h-14 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center"}>
            <span className={"material-symbols-outlined text-[28px]"} aria-hidden={"true"}>{"error"}</span>
          </span>
          <h2 className={"font-title text-title-lg text-light-error"} data-i18n={"errorTitle"}>{"Unable to Load Validation History"}</h2>
          <p className={"text-body-md text-light-on-surface-variant max-w-md"} data-i18n={"errorDesc"}>{"Validation history records could not be retrieved right now. Please try again."}</p>
          <button id={"retryHistoryBtn"} type={"button"} className={"mt-gutter-xs inline-flex items-center gap-1.5 px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-purple transition-colors"} data-i18n={"retryBtn"}>{"Retry"}</button>
        </section>
        <section id={"historyEmptySection"} hidden={true} aria-live={"polite"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center justify-center gap-gutter-sm shadow-sm"}>
          <span className={"w-14 h-14 rounded-full bg-light-purple-container text-light-purple flex items-center justify-center"}>
            <span className={"material-symbols-outlined text-[28px]"} aria-hidden={"true"}>{"history_toggle_off"}</span>
          </span>
          <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"emptyTitle"}>{"No validation records found."}</h2>
          <p className={"text-body-md text-light-on-surface-variant max-w-md"} data-i18n={"emptyDesc"}>{"No QR validation attempts match your selected trip, date, or status filters."}</p>
          <button id={"resetHistoryBtn"} type={"button"} className={"mt-gutter-xs inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-full border border-light-outline-variant text-label-lg text-light-primary hover:border-light-purple hover:bg-light-purple-container transition-colors"} data-i18n={"resetFiltersBtn"}>{"Reset Filters"}</button>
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
