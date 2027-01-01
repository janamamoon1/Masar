import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/PassengerList.js';
import PortalSidebar from '../../components/layout/PortalSidebar.jsx';
import asset0 from '../../assets/stitch/masar-logo.png';
import asset1 from '../../assets/stitch/passenger-list-illustration.png';

// Visual structure converted from the team's approved Stitch export.
export default function PassengerList() {
  return <PageFrame init={init} title={"Passenger List — MASAR Operator Portal"} section="operator">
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
            <span className={"font-title text-title-md text-light-primary"} data-i18n={"topBarTitle"}>{"Passenger List"}</span>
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
          <a href={"/operator/dashboard"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navDashboard"}>{"Dashboard"}</a>
          <a href={"/operator/trips"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navAssignedTrips"}>{"My Assigned Trips"}</a>
          <a href={"/operator/passengers"} data-owner-only={"true"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-purple bg-light-purple-container/60"} data-i18n={"navPassengerLists"}>{"Passenger Lists"}</a>
          <a href={"/operator/scanner"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navQrScanner"}>{"QR Scanner"}</a>
          <a href={"/operator/history"} data-owner-only={"true"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navValidationHistory"}>{"Validation History"}</a>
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
        <section className={"flex flex-col gap-gutter-sm"}>
          <div>
            <a href={"/operator/trips"} className={"inline-flex items-center gap-1.5 text-label-lg text-light-purple hover:text-light-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple rounded-md px-1 py-0.5"}>
              <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_back"}</span>
              <span data-i18n={"backToTrips"}>{"Back to My Assigned Trips"}</span>
            </a>
          </div>
          <div className={"flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md"}>
            <div className={"flex flex-col gap-gutter-xs"}>
              <div className={"flex flex-wrap items-center gap-gutter-sm"}>
                <h1 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"pageTitle"}>{" Passenger List "}</h1>
                <span data-owner-only={"true"} className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm tabular-nums"}>
                  <span id={"headerPassengerCount"}>{"7"}</span>
                  <span data-i18n={"passengersBadgeLabel"}>{"Passengers"}</span>
                </span>
              </div>
              <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"pageSubtitle"}>{" View the passengers registered for this trip and check their ticket verification status. "}</p>
            </div>
            <div className={"shrink-0"}>
              <a href={"/operator/scanner"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg py-gutter-sm rounded-full bg-light-purple text-light-on-purple text-label-lg hover:bg-light-primary transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple whitespace-nowrap"}>
                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
                <span data-i18n={"scanQrTicket"}>{"Scan QR Ticket"}</span>
              </a>
            </div>
          </div>
        </section>
        <section id={"accessDeniedSection"} hidden={true} aria-live={"polite"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-error/30 p-gutter-xl text-center flex flex-col items-center justify-center gap-gutter-md shadow-sm"}>
          <span className={"w-16 h-16 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center"}>
            <span className={"material-symbols-outlined text-[32px]"} aria-hidden={"true"}>{"gpp_bad"}</span>
          </span>
          <div className={"flex flex-col gap-gutter-xs max-w-md"}>
            <h2 className={"font-headline text-headline-md text-light-error"} data-i18n={"accessDeniedTitle"}>{"Access Denied"}</h2>
            <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"accessDeniedDesc"}>{" The Passenger List is restricted to authorized Bus Owners. Employees can scan tickets for their assigned trips using the QR Scanner. "}</p>
          </div>
          <a href={"/operator/scanner"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-purple transition-colors shadow-sm"}>
            <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
            <span data-i18n={"goToScannerBtn"}>{"Open QR Scanner"}</span>
          </a>
        </section>
        <section data-owner-only={"true"} aria-label={"Selected Trip Information"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm"}>
          <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm mb-gutter-md border-b border-light-outline-variant"}>
            <div className={"flex items-center gap-gutter-xs"}>
              <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"directions_bus"}</span>
              <h2 className={"font-title text-title-md text-light-primary"} data-i18n={"selectedTripHeading"}>{"Selected Trip Summary"}</h2>
            </div>
            <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
              <span className={"w-1.5 h-1.5 rounded-full bg-light-purple"}></span>
              <span data-i18n={"sampleDataNotice"}>{"Sample Trip Data"}</span>
            </span>
          </div>
          <div className={"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-gutter-md"}>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"tripRefLabel"}>{"Trip Reference"}</span>
              <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"tripRefValue"}>{"[Trip Ref A]"}</span>
            </div>
            <div className={"flex flex-col gap-0.5 col-span-2 sm:col-span-2 lg:col-span-2"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"universityLabel"}>{"University"}</span>
              <span className={"text-body-md text-light-primary"} data-i18n={"universityValue"}>{"[University Campus Placeholder]"}</span>
            </div>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Route / Destination"}</span>
              <span className={"font-title text-title-md text-light-primary"} data-i18n={"routeValue"}>{"[Route Name A]"}</span>
            </div>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"travelDateLabel"}>{"Travel Date"}</span>
              <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"travelDateValue"}>{"[Travel Date]"}</span>
            </div>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"departureLabel"}>{"Departure Time"}</span>
              <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"departureValue"}>{"[Time]"}</span>
            </div>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"assignedBusLabel"}>{"Assigned Bus"}</span>
              <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"assignedBusValue"}>{"[Bus ID A]"}</span>
            </div>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"totalPassengersLabel"}>{"Total Passengers"}</span>
              <span className={"text-body-md text-light-primary tabular-nums"}>{"7 / 45"}</span>
            </div>
          </div>
        </section>
        <section id={"passengerControlsSection"} data-owner-only={"true"} aria-label={"Passenger Filters and Search"} className={"flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md"}>
          <div className={"flex flex-wrap items-center gap-gutter-sm"}>
            <div className={"inline-flex flex-wrap items-center gap-gutter-xs bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant rounded-full p-1"}>
              <button type={"button"} data-filter={"all"} aria-pressed={"true"} className={"passenger-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg bg-light-purple text-light-on-purple transition-colors whitespace-nowrap"} data-i18n={"filterAll"}>{" All "}</button>
              <button type={"button"} data-filter={"not-scanned"} aria-pressed={"false"} className={"passenger-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"filterNotScanned"}>{" Not Scanned "}</button>
              <button type={"button"} data-filter={"verified"} aria-pressed={"false"} className={"passenger-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"filterVerified"}>{" Successfully Verified "}</button>
              <button type={"button"} data-filter={"rejected"} aria-pressed={"false"} className={"passenger-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"filterRejected"}>{" Rejected "}</button>
            </div>
            <button id={"toggleEmptyPreviewBtn"} type={"button"} aria-pressed={"false"} className={"inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-full bg-light-surface/95 border border-light-outline-variant text-label-sm text-light-on-surface-variant hover:border-light-purple hover:text-light-primary transition-colors whitespace-nowrap"}>
              <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>{"visibility"}</span>
              <span data-i18n={"previewEmptyBtn"}>{"Preview Empty State"}</span>
            </button>
          </div>
          <div className={"flex items-center gap-gutter-sm w-full lg:w-auto"}>
            <div className={"relative flex-1 sm:w-80"}>
              <span className={"material-symbols-outlined text-[18px] text-light-outline absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"} aria-hidden={"true"}>{"search"}</span>
              <input id={"passengerSearchInput"} type={"search"} aria-label={"Search by passenger name or ticket reference"} placeholder={"Search passenger name or ticket ref..."} data-i18n-placeholder={"searchPlaceholder"} className={"w-full min-h-11 ps-9 pe-3 py-2 rounded-full bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-purple focus:ring-1 focus:ring-light-purple"} />
            </div>
            <span className={"hidden sm:inline-flex items-center gap-1 px-3 py-2 rounded-full bg-light-surface/95 border border-light-outline-variant text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap"}>
              <span id={"visibleCountDisplay"}>{"7"}</span>
              <span data-i18n={"showingLabel"}>{"Shown"}</span>
            </span>
          </div>
        </section>
        <section id={"passengerTableSection"} data-owner-only={"true"} aria-label={"Registered Passengers"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant shadow-sm overflow-hidden"}>
          <div className={"hidden md:block overflow-x-auto"}>
            <table className={"w-full text-start border-collapse"}>
              <thead>
                <tr className={"border-b border-light-outline-variant bg-light-surface-variant/60"}>
                  <th scope={"col"} className={"px-gutter-lg py-gutter-md text-start text-label-lg text-light-primary"} data-i18n={"colPassengerName"}>{"Passenger Name"}</th>
                  <th scope={"col"} className={"px-gutter-lg py-gutter-md text-start text-label-lg text-light-primary"} data-i18n={"colTicketRef"}>{"Ticket Reference"}</th>
                  <th scope={"col"} className={"px-gutter-lg py-gutter-md text-start text-label-lg text-light-primary"} data-i18n={"colSeatNumber"}>{"Seat Number"}</th>
                  <th scope={"col"} className={"px-gutter-lg py-gutter-md text-start text-label-lg text-light-primary"} data-i18n={"colTicketStatus"}>{"Ticket Status"}</th>
                  <th scope={"col"} className={"px-gutter-lg py-gutter-md text-start text-label-lg text-light-primary"} data-i18n={"colVerificationStatus"}>{"Verification Status"}</th>
                </tr>
              </thead>
              <tbody id={"passengerTableBody"} className={"divide-y divide-light-outline-variant/70"}>
                <tr data-verification={"not-scanned"} data-search={"layla al-rashid msr-tkt-101"} className={"passenger-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-lg py-gutter-md text-body-md font-medium text-light-primary"} data-i18n={"p1Name"}>{"Layla Al-Rashid"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-101"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-primary tabular-nums"}>{"A1"}</td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm"} data-i18n={"ticketValid"}>{"Valid"}</span>
                  </td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
                      <span className={"w-1.5 h-1.5 rounded-full bg-light-purple"}></span>
                      <span data-i18n={"statusNotScanned"}>{"Not Scanned"}</span>
                    </span>
                  </td>
                </tr>
                <tr data-verification={"verified"} data-search={"tariq al-harbi msr-tkt-102"} className={"passenger-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-lg py-gutter-md text-body-md font-medium text-light-primary"} data-i18n={"p2Name"}>{"Tariq Al-Harbi"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-102"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-primary tabular-nums"}>{"A2"}</td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant text-label-sm"} data-i18n={"ticketUsed"}>{"Used"}</span>
                  </td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                      <span className={"material-symbols-outlined text-[15px]"} aria-hidden={"true"}>{"check_circle"}</span>
                      <span data-i18n={"statusVerified"}>{"Successfully Verified"}</span>
                    </span>
                  </td>
                </tr>
                <tr data-verification={"verified"} data-search={"maha al-otaibi msr-tkt-103"} className={"passenger-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-lg py-gutter-md text-body-md font-medium text-light-primary"} data-i18n={"p3Name"}>{"Maha Al-Otaibi"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-103"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-primary tabular-nums"}>{"B1"}</td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant text-label-sm"} data-i18n={"ticketUsed"}>{"Used"}</span>
                  </td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                      <span className={"material-symbols-outlined text-[15px]"} aria-hidden={"true"}>{"check_circle"}</span>
                      <span data-i18n={"statusVerified"}>{"Successfully Verified"}</span>
                    </span>
                  </td>
                </tr>
                <tr data-verification={"not-scanned"} data-search={"ziad al-ghamdi msr-tkt-104"} className={"passenger-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-lg py-gutter-md text-body-md font-medium text-light-primary"} data-i18n={"p4Name"}>{"Ziad Al-Ghamdi"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-104"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-primary tabular-nums"}>{"B2"}</td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm"} data-i18n={"ticketValid"}>{"Valid"}</span>
                  </td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
                      <span className={"w-1.5 h-1.5 rounded-full bg-light-purple"}></span>
                      <span data-i18n={"statusNotScanned"}>{"Not Scanned"}</span>
                    </span>
                  </td>
                </tr>
                <tr data-verification={"verified"} data-search={"huda al-shehri msr-tkt-105"} className={"passenger-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-lg py-gutter-md text-body-md font-medium text-light-primary"} data-i18n={"p5Name"}>{"Huda Al-Shehri"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-105"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-primary tabular-nums"}>{"C1"}</td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant text-label-sm"} data-i18n={"ticketUsed"}>{"Used"}</span>
                  </td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                      <span className={"material-symbols-outlined text-[15px]"} aria-hidden={"true"}>{"check_circle"}</span>
                      <span data-i18n={"statusVerified"}>{"Successfully Verified"}</span>
                    </span>
                  </td>
                </tr>
                <tr data-verification={"not-scanned"} data-search={"faisal al-qahtani msr-tkt-106"} className={"passenger-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-lg py-gutter-md text-body-md font-medium text-light-primary"} data-i18n={"p6Name"}>{"Faisal Al-Qahtani"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-106"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-primary tabular-nums"}>{"C3"}</td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm"} data-i18n={"ticketValid"}>{"Valid"}</span>
                  </td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
                      <span className={"w-1.5 h-1.5 rounded-full bg-light-purple"}></span>
                      <span data-i18n={"statusNotScanned"}>{"Not Scanned"}</span>
                    </span>
                  </td>
                </tr>
                <tr data-verification={"rejected"} data-search={"nasser al-dosari msr-tkt-107"} className={"passenger-row hover:bg-light-surface-variant/40 transition-colors"}>
                  <td className={"px-gutter-lg py-gutter-md text-body-md font-medium text-light-primary"} data-i18n={"p7Name"}>{"Nasser Al-Dosari"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-107"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-primary tabular-nums"}>{"D1"}</td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container/70 text-light-on-error-container text-label-sm"} data-i18n={"ticketCancelled"}>{"Cancelled"}</span>
                  </td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"}>
                      <span className={"material-symbols-outlined text-[15px]"} aria-hidden={"true"}>{"cancel"}</span>
                      <span data-i18n={"statusRejected"}>{"Rejected"}</span>
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div id={"passengerMobileList"} className={"md:hidden divide-y divide-light-outline-variant"}>
            <article data-verification={"not-scanned"} data-search={"layla al-rashid msr-tkt-101"} className={"passenger-mobile-card p-gutter-md flex flex-col gap-gutter-sm"}>
              <div className={"flex items-start justify-between gap-gutter-sm"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"p1Name"}>{"Layla Al-Rashid"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-101"}</span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm"} data-i18n={"ticketValid"}>{"Valid"}</span>
              </div>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pt-1"}>
                <span className={"text-body-md text-light-on-surface-variant"}>
                  <span data-i18n={"colSeatNumber"}>{"Seat Number"}</span>
                  {": "}
                  <strong className={"text-light-primary tabular-nums"}>{"A1"}</strong>
                </span>
                <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
                  <span className={"w-1.5 h-1.5 rounded-full bg-light-purple"}></span>
                  <span data-i18n={"statusNotScanned"}>{"Not Scanned"}</span>
                </span>
              </div>
            </article>
            <article data-verification={"verified"} data-search={"tariq al-harbi msr-tkt-102"} className={"passenger-mobile-card p-gutter-md flex flex-col gap-gutter-sm"}>
              <div className={"flex items-start justify-between gap-gutter-sm"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"p2Name"}>{"Tariq Al-Harbi"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-102"}</span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant text-label-sm"} data-i18n={"ticketUsed"}>{"Used"}</span>
              </div>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pt-1"}>
                <span className={"text-body-md text-light-on-surface-variant"}>
                  <span data-i18n={"colSeatNumber"}>{"Seat Number"}</span>
                  {": "}
                  <strong className={"text-light-primary tabular-nums"}>{"A2"}</strong>
                </span>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                  <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"check_circle"}</span>
                  <span data-i18n={"statusVerified"}>{"Successfully Verified"}</span>
                </span>
              </div>
            </article>
            <article data-verification={"verified"} data-search={"maha al-otaibi msr-tkt-103"} className={"passenger-mobile-card p-gutter-md flex flex-col gap-gutter-sm"}>
              <div className={"flex items-start justify-between gap-gutter-sm"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"p3Name"}>{"Maha Al-Otaibi"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-103"}</span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant text-label-sm"} data-i18n={"ticketUsed"}>{"Used"}</span>
              </div>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pt-1"}>
                <span className={"text-body-md text-light-on-surface-variant"}>
                  <span data-i18n={"colSeatNumber"}>{"Seat Number"}</span>
                  {": "}
                  <strong className={"text-light-primary tabular-nums"}>{"B1"}</strong>
                </span>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                  <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"check_circle"}</span>
                  <span data-i18n={"statusVerified"}>{"Successfully Verified"}</span>
                </span>
              </div>
            </article>
            <article data-verification={"not-scanned"} data-search={"ziad al-ghamdi msr-tkt-104"} className={"passenger-mobile-card p-gutter-md flex flex-col gap-gutter-sm"}>
              <div className={"flex items-start justify-between gap-gutter-sm"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"p4Name"}>{"Ziad Al-Ghamdi"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-104"}</span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm"} data-i18n={"ticketValid"}>{"Valid"}</span>
              </div>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pt-1"}>
                <span className={"text-body-md text-light-on-surface-variant"}>
                  <span data-i18n={"colSeatNumber"}>{"Seat Number"}</span>
                  {": "}
                  <strong className={"text-light-primary tabular-nums"}>{"B2"}</strong>
                </span>
                <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
                  <span className={"w-1.5 h-1.5 rounded-full bg-light-purple"}></span>
                  <span data-i18n={"statusNotScanned"}>{"Not Scanned"}</span>
                </span>
              </div>
            </article>
            <article data-verification={"verified"} data-search={"huda al-shehri msr-tkt-105"} className={"passenger-mobile-card p-gutter-md flex flex-col gap-gutter-sm"}>
              <div className={"flex items-start justify-between gap-gutter-sm"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"p5Name"}>{"Huda Al-Shehri"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-105"}</span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant text-label-sm"} data-i18n={"ticketUsed"}>{"Used"}</span>
              </div>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pt-1"}>
                <span className={"text-body-md text-light-on-surface-variant"}>
                  <span data-i18n={"colSeatNumber"}>{"Seat Number"}</span>
                  {": "}
                  <strong className={"text-light-primary tabular-nums"}>{"C1"}</strong>
                </span>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                  <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"check_circle"}</span>
                  <span data-i18n={"statusVerified"}>{"Successfully Verified"}</span>
                </span>
              </div>
            </article>
            <article data-verification={"not-scanned"} data-search={"faisal al-qahtani msr-tkt-106"} className={"passenger-mobile-card p-gutter-md flex flex-col gap-gutter-sm"}>
              <div className={"flex items-start justify-between gap-gutter-sm"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"p6Name"}>{"Faisal Al-Qahtani"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-106"}</span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm"} data-i18n={"ticketValid"}>{"Valid"}</span>
              </div>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pt-1"}>
                <span className={"text-body-md text-light-on-surface-variant"}>
                  <span data-i18n={"colSeatNumber"}>{"Seat Number"}</span>
                  {": "}
                  <strong className={"text-light-primary tabular-nums"}>{"C3"}</strong>
                </span>
                <span className={"inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
                  <span className={"w-1.5 h-1.5 rounded-full bg-light-purple"}></span>
                  <span data-i18n={"statusNotScanned"}>{"Not Scanned"}</span>
                </span>
              </div>
            </article>
            <article data-verification={"rejected"} data-search={"nasser al-dosari msr-tkt-107"} className={"passenger-mobile-card p-gutter-md flex flex-col gap-gutter-sm"}>
              <div className={"flex items-start justify-between gap-gutter-sm"}>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"p7Name"}>{"Nasser Al-Dosari"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"}>{"MSR-TKT-107"}</span>
                </div>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container/70 text-light-on-error-container text-label-sm"} data-i18n={"ticketCancelled"}>{"Cancelled"}</span>
              </div>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pt-1"}>
                <span className={"text-body-md text-light-on-surface-variant"}>
                  <span data-i18n={"colSeatNumber"}>{"Seat Number"}</span>
                  {": "}
                  <strong className={"text-light-primary tabular-nums"}>{"D1"}</strong>
                </span>
                <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"}>
                  <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"cancel"}</span>
                  <span data-i18n={"statusRejected"}>{"Rejected"}</span>
                </span>
              </div>
            </article>
          </div>
        </section>
        <section id={"emptyStateSection"} hidden={true} aria-live={"polite"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center justify-center gap-gutter-sm shadow-sm"}>
          <span className={"w-14 h-14 rounded-full bg-light-purple-container text-light-purple flex items-center justify-center"}>
            <span className={"material-symbols-outlined text-[28px]"} aria-hidden={"true"}>{"person_off"}</span>
          </span>
          <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"emptyTitle"}>{"No Passengers Yet"}</h2>
          <p className={"text-body-md text-light-on-surface-variant max-w-md"} data-i18n={"emptyDescription"}>{" There are currently no passengers registered for this trip. "}</p>
          <button id={"resetPassengersBtn"} type={"button"} className={"mt-gutter-xs inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-full border border-light-outline-variant text-label-lg text-light-primary hover:border-light-purple hover:bg-light-purple-container transition-colors"} data-i18n={"resetFiltersBtn"}>{" Show Registered Passengers "}</button>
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
