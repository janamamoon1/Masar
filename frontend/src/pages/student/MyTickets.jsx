import asset1 from '../../assets/stitch/my-tickets-illustration.png';
import DemoBookingCard from '../../components/stitch/DemoBookingCard.jsx';
import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/MyTickets.js';
import PortalSidebar from '../../components/layout/PortalSidebar.jsx';
import asset0 from '../../assets/stitch/masar-logo.png';

// Visual structure converted from the team's approved Stitch export.
export default function MyTickets() {
  return <PageFrame init={init} title={"My Tickets — MASAR"} section="student">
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
          <span className={"hidden lg:inline-block font-title text-title-md text-light-primary"} data-i18n={"topBarTitle"}>{"My Tickets"}</span>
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
          <a href={"/student/tickets"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-purple bg-light-purple-container/60"} data-i18n={"navMyTickets"}>{"My Tickets"}</a>
          <a href={"/student/history"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navBookingHistory"}>{"Booking History"}</a>
          <a href={"/student/profile"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navMyProfile"}>{"My Profile"}</a>
          <a href={"/login"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-error hover:bg-light-error-container"} data-i18n={"signOut"}>{"Sign Out"}</a>
        </nav>
      </div>
    </header>
    <main className={"flex-1 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl"}>
      <section className={"flex flex-col gap-gutter-xs"}>
        <h1 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"pageTitle"}>{" My Tickets "}</h1>
        <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"pageSubtitle"}>{" View and manage all your university bus tickets in one place. "}</p>
      </section>
      <section aria-label={"Ticket Status Filters"} className={"flex flex-wrap items-center gap-gutter-sm"}>
        <div className={"inline-flex flex-wrap items-center gap-gutter-xs bg-light-surface border border-light-outline-variant rounded-full p-1"}>
          <button type={"button"} data-filter={"all"} aria-pressed={"true"} className={"filter-tab-btn px-gutter-md py-1.5 rounded-full text-label-lg bg-light-purple text-light-on-purple transition-colors whitespace-nowrap"} data-i18n={"filterAll"}>{" All Tickets "}</button>
          <button type={"button"} data-filter={"valid"} aria-pressed={"false"} className={"filter-tab-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"statusValid"}>{" Valid "}</button>
          <button type={"button"} data-filter={"used"} aria-pressed={"false"} className={"filter-tab-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"statusUsed"}>{" Used "}</button>
          <button type={"button"} data-filter={"cancelled"} aria-pressed={"false"} className={"filter-tab-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"statusCancelled"}>{" Cancelled "}</button>
          <button type={"button"} data-filter={"expired"} aria-pressed={"false"} className={"filter-tab-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"statusExpired"}>{" Expired "}</button>
        </div>
      </section>
      <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"}>
        <div className={"lg:col-span-8 flex flex-col gap-gutter-md"}>
          <div id={"ticketsListContainer"} className={"flex flex-col gap-gutter-md"}>
            <DemoBookingCard />
            <article data-ticket-status={"valid"} data-ticket-id={"[Ticket ID Placeholder A]"} data-ticket-direction={"outbound"} data-ticket-univ={"[University Campus Placeholder]"} data-ticket-route={"[Route Name A]"} data-ticket-date={"[Travel Date Placeholder]"} data-ticket-time={"[Departure Time]"} data-ticket-dep={"[Departure Location]"} data-ticket-arr={"[Arrival Location]"} data-ticket-price={"[Ticket Price]"} className={"ticket-item-card bg-light-surface rounded-xl border border-light-purple-border p-gutter-lg shadow-sm flex flex-col gap-gutter-md transition-colors"}>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
                <div className={"flex items-center gap-gutter-sm"}>
                  <img src={asset0} alt={"MASAR Logo"} className={"w-9 h-9 object-contain rounded-md bg-light-surface-variant p-1 shrink-0"} />
                  <div className={"flex flex-col"}>
                    <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"ticket1Id"}>{"[Ticket ID Placeholder A]"}</span>
                    <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"ticket1Univ"}>{"[University Campus Placeholder]"}</span>
                  </div>
                </div>
                <div className={"flex items-center gap-gutter-xs"}>
                  <span className={"px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"directionOutbound"}>{"Outbound"}</span>
                  <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                    <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"check_circle"}</span>
                    <span data-i18n={"statusValid"}>{"Valid"}</span>
                  </span>
                </div>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter-md"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Bus Route"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"ticket1Route"}>{"[Route Name A]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"dateTimeLabel"}>{"Date & Departure"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"ticket1DateTime"}>{"[Travel Date] · [Departure Time]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"priceLabel"}>{"Ticket Price"}</span>
                  <span className={"font-title text-title-md text-light-purple tabular-nums"} data-i18n={"samplePrice"}>{"[Ticket Price]"}</span>
                </div>
              </div>
              <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60"}>
                <div className={"flex flex-wrap items-center gap-gutter-xs text-body-md text-light-on-surface-variant"}>
                  <span data-i18n={"sampleDepLoc"}>{"[Departure Location]"}</span>
                  <span className={"material-symbols-outlined text-[16px] text-light-purple rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                  <span data-i18n={"sampleArrLoc"}>{"[Arrival Location]"}</span>
                </div>
                <a href={"/student/ticket"} className={"view-ticket-link inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors shrink-0"}>
                  <span className={"text-label-lg"} data-i18n={"viewTicketBtn"}>{"View Ticket"}</span>
                  <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                </a>
              </div>
            </article>
            <article data-ticket-status={"used"} data-ticket-id={"[Ticket ID Placeholder B]"} data-ticket-direction={"return"} data-ticket-univ={"[University Campus Placeholder]"} data-ticket-route={"[Route Name B]"} data-ticket-date={"[Travel Date Placeholder]"} data-ticket-time={"[Departure Time]"} data-ticket-dep={"[Departure Location]"} data-ticket-arr={"[Arrival Location]"} data-ticket-price={"[Ticket Price]"} className={"ticket-item-card bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md transition-colors"}>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
                <div className={"flex items-center gap-gutter-sm"}>
                  <img src={asset0} alt={"MASAR Logo"} className={"w-9 h-9 object-contain rounded-md bg-light-surface-variant p-1 shrink-0"} />
                  <div className={"flex flex-col"}>
                    <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"ticket2Id"}>{"[Ticket ID Placeholder B]"}</span>
                    <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"ticket1Univ"}>{"[University Campus Placeholder]"}</span>
                  </div>
                </div>
                <div className={"flex items-center gap-gutter-xs"}>
                  <span className={"px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm"} data-i18n={"directionReturn"}>{"Return"}</span>
                  <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-surface-variant text-light-on-surface-variant text-label-sm"}>
                    <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"task_alt"}</span>
                    <span data-i18n={"statusUsed"}>{"Used"}</span>
                  </span>
                </div>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter-md"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Bus Route"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"ticket2Route"}>{"[Route Name B]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"dateTimeLabel"}>{"Date & Departure"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"ticket1DateTime"}>{"[Travel Date] · [Departure Time]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"priceLabel"}>{"Ticket Price"}</span>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"samplePrice"}>{"[Ticket Price]"}</span>
                </div>
              </div>
              <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60"}>
                <div className={"flex flex-wrap items-center gap-gutter-xs text-body-md text-light-on-surface-variant"}>
                  <span data-i18n={"sampleDepLoc"}>{"[Departure Location]"}</span>
                  <span className={"material-symbols-outlined text-[16px] text-light-purple rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                  <span data-i18n={"sampleArrLoc"}>{"[Arrival Location]"}</span>
                </div>
                <a href={"/student/ticket"} className={"view-ticket-link inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors shrink-0"}>
                  <span className={"text-label-lg"} data-i18n={"viewTicketBtn"}>{"View Ticket"}</span>
                  <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                </a>
              </div>
            </article>
            <article data-ticket-status={"cancelled"} data-ticket-id={"[Ticket ID Placeholder C]"} data-ticket-direction={"outbound"} data-ticket-univ={"[University Campus Placeholder]"} data-ticket-route={"[Route Name C]"} data-ticket-date={"[Travel Date Placeholder]"} data-ticket-time={"[Departure Time]"} data-ticket-dep={"[Departure Location]"} data-ticket-arr={"[Arrival Location]"} data-ticket-price={"[Ticket Price]"} className={"ticket-item-card bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md transition-colors"}>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
                <div className={"flex items-center gap-gutter-sm"}>
                  <img src={asset0} alt={"MASAR Logo"} className={"w-9 h-9 object-contain rounded-md bg-light-surface-variant p-1 shrink-0"} />
                  <div className={"flex flex-col"}>
                    <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"ticket3Id"}>{"[Ticket ID Placeholder C]"}</span>
                    <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"ticket1Univ"}>{"[University Campus Placeholder]"}</span>
                  </div>
                </div>
                <div className={"flex items-center gap-gutter-xs"}>
                  <span className={"px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"directionOutbound"}>{"Outbound"}</span>
                  <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"}>
                    <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"cancel"}</span>
                    <span data-i18n={"statusCancelled"}>{"Cancelled"}</span>
                  </span>
                </div>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter-md"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Bus Route"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"ticket3Route"}>{"[Route Name C]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"dateTimeLabel"}>{"Date & Departure"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"ticket1DateTime"}>{"[Travel Date] · [Departure Time]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"priceLabel"}>{"Ticket Price"}</span>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"samplePrice"}>{"[Ticket Price]"}</span>
                </div>
              </div>
              <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60"}>
                <div className={"flex flex-wrap items-center gap-gutter-xs text-body-md text-light-on-surface-variant"}>
                  <span data-i18n={"sampleDepLoc"}>{"[Departure Location]"}</span>
                  <span className={"material-symbols-outlined text-[16px] text-light-purple rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                  <span data-i18n={"sampleArrLoc"}>{"[Arrival Location]"}</span>
                </div>
                <a href={"/student/ticket"} className={"view-ticket-link inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors shrink-0"}>
                  <span className={"text-label-lg"} data-i18n={"viewTicketBtn"}>{"View Ticket"}</span>
                  <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                </a>
              </div>
            </article>
            <article data-ticket-status={"expired"} data-ticket-id={"[Ticket ID Placeholder D]"} data-ticket-direction={"return"} data-ticket-univ={"[University Campus Placeholder]"} data-ticket-route={"[Route Name D]"} data-ticket-date={"[Travel Date Placeholder]"} data-ticket-time={"[Departure Time]"} data-ticket-dep={"[Departure Location]"} data-ticket-arr={"[Arrival Location]"} data-ticket-price={"[Ticket Price]"} className={"ticket-item-card bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md transition-colors"}>
              <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
                <div className={"flex items-center gap-gutter-sm"}>
                  <img src={asset0} alt={"MASAR Logo"} className={"w-9 h-9 object-contain rounded-md bg-light-surface-variant p-1 shrink-0"} />
                  <div className={"flex flex-col"}>
                    <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"ticket4Id"}>{"[Ticket ID Placeholder D]"}</span>
                    <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"ticket1Univ"}>{"[University Campus Placeholder]"}</span>
                  </div>
                </div>
                <div className={"flex items-center gap-gutter-xs"}>
                  <span className={"px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm"} data-i18n={"directionReturn"}>{"Return"}</span>
                  <span className={"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant text-label-sm"}>
                    <span className={"material-symbols-outlined text-[14px]"} aria-hidden={"true"}>{"schedule"}</span>
                    <span data-i18n={"statusExpired"}>{"Expired"}</span>
                  </span>
                </div>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter-md"}>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Bus Route"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"ticket4Route"}>{"[Route Name D]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"dateTimeLabel"}>{"Date & Departure"}</span>
                  <span className={"text-body-md text-light-primary tabular-nums"} data-i18n={"ticket1DateTime"}>{"[Travel Date] · [Departure Time]"}</span>
                </div>
                <div className={"flex flex-col gap-0.5"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"priceLabel"}>{"Ticket Price"}</span>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"samplePrice"}>{"[Ticket Price]"}</span>
                </div>
              </div>
              <div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60"}>
                <div className={"flex flex-wrap items-center gap-gutter-xs text-body-md text-light-on-surface-variant"}>
                  <span data-i18n={"sampleDepLoc"}>{"[Departure Location]"}</span>
                  <span className={"material-symbols-outlined text-[16px] text-light-purple rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                  <span data-i18n={"sampleArrLoc"}>{"[Arrival Location]"}</span>
                </div>
                <a href={"/student/ticket"} className={"view-ticket-link inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors shrink-0"}>
                  <span className={"text-label-lg"} data-i18n={"viewTicketBtn"}>{"View Ticket"}</span>
                  <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
                </a>
              </div>
            </article>
          </div>
          <div id={"emptyTicketsState"} hidden={true} className={"bg-light-surface rounded-xl border border-dashed border-light-purple-border p-gutter-xl text-center flex flex-col items-center gap-gutter-md"}>
            <div className={"w-14 h-14 rounded-full bg-light-purple-container flex items-center justify-center"}>
              <span className={"material-symbols-outlined text-[28px] text-light-purple"} aria-hidden={"true"}>{"confirmation_number"}</span>
            </div>
            <div className={"flex flex-col gap-gutter-xs"}>
              <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"emptyTitle"}>{"No Tickets Yet"}</h2>
              <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"emptyDesc"}>{" Your purchased university bus tickets will appear here. "}</p>
            </div>
            <a href={"/student/trips"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-12 px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple transition-colors"}>
              <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"directions_bus"}</span>
              <span className={"text-label-lg"} data-i18n={"browseTripsBtn"}>{"Browse Trips"}</span>
            </a>
          </div>
        </div>
        <aside className={"lg:col-span-4"}>
  <div className={"bg-light-surface rounded-xl border border-light-purple-border p-gutter-md shadow-sm flex flex-col gap-gutter-md"}>
    <div className={"rounded-lg bg-light-background overflow-hidden border border-light-outline-variant/60"}>
      <img src={asset1} alt={"3D organized collection of floating digital university bus tickets"} className={"w-full h-auto object-cover"} />
    </div>
    <div className={"px-gutter-xs pb-gutter-xs flex flex-col gap-gutter-xs"}>
      <span className={"font-title text-title-md text-light-primary"} data-i18n={"visualTitle"}>{"Organized Digital Passes"}</span>
      <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"visualDesc"}>{" Each outbound and return journey has its own separate digital ticket and unique QR code. Once scanned by an operator, a ticket becomes Used and cannot be reused. "}</p>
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
