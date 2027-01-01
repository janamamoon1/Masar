import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/BrowseTrips.js';
import PortalSidebar from '../../components/layout/PortalSidebar.jsx';
import asset0 from '../../assets/stitch/masar-logo.png';
import asset1 from '../../assets/stitch/browse-trips-book-illustration.png';

// Visual structure converted from the team's approved Stitch export.
export default function BrowseTrips() {
  return <PageFrame init={init} title={"Browse Trips & Book — MASAR"} section="student">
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
          <span className={"hidden lg:inline-block font-title text-title-md text-light-primary"} data-i18n={"navBrowseTrips"}>{"Browse Trips"}</span>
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
      <section className={"bg-light-surface rounded-xl border border-light-purple-border p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg"}>
        <div className={"flex flex-col gap-gutter-sm"}>
          <span className={"inline-flex items-center self-start gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
            <span className={"material-symbols-outlined text-[16px] text-light-purple"} aria-hidden={"true"}>{"confirmation_number"}</span>
            <span data-i18n={"bookingBadge"}>{"Trip Reservation"}</span>
          </span>
          <h1 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"pageTitle"}>{" Book Your Trip "}</h1>
          <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"pageSubtitle"}>{" Find an available university bus trip and reserve your ticket easily. "}</p>
        </div>
        <div className={"w-36 sm:w-44 shrink-0 rounded-xl bg-light-background border border-light-purple-border p-1.5 shadow-sm overflow-hidden self-center md:self-auto"}>
          <img src={asset1} alt={"University bus and digital ticket pass illustration"} className={"w-full h-28 object-cover rounded-lg"} />
        </div>
      </section>
      <section className={"bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"}>
        <div className={"flex flex-col gap-gutter-sm"}>
          <span className={"font-title text-title-md text-light-primary"} data-i18n={"directionHeading"}>{"Select Trip Direction"}</span>
          <div className={"grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"}>
            <button id={"dirOutboundBtn"} type={"button"} aria-pressed={"true"} className={"flex items-center justify-between gap-gutter-md p-gutter-md rounded-xl border-2 border-light-purple bg-light-purple-container/60 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"}>
              <div className={"flex items-center gap-gutter-md"}>
                <div className={"w-10 h-10 rounded-lg bg-light-purple text-light-on-purple flex items-center justify-center shrink-0"}>
                  <span className={"material-symbols-outlined text-[20px] rtl:rotate-180"} aria-hidden={"true"}>{"east"}</span>
                </div>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"outboundTitle"}>{"Outbound Trip"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"outboundDesc"}>{"To University Campus"}</span>
                </div>
              </div>
              <span id={"dirOutboundCheck"} className={"material-symbols-outlined text-[22px] text-light-purple"} aria-hidden={"true"}>{"check_circle"}</span>
            </button>
            <button id={"dirReturnBtn"} type={"button"} aria-pressed={"false"} className={"flex items-center justify-between gap-gutter-md p-gutter-md rounded-xl border border-light-outline-variant bg-light-surface hover:border-light-purple text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"}>
              <div className={"flex items-center gap-gutter-md"}>
                <div className={"w-10 h-10 rounded-lg bg-light-primary-container text-light-secondary flex items-center justify-center shrink-0"}>
                  <span className={"material-symbols-outlined text-[20px] rtl:rotate-180"} aria-hidden={"true"}>{"west"}</span>
                </div>
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"returnTitle"}>{"Return Trip"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"returnDesc"}>{"From University Campus"}</span>
                </div>
              </div>
              <span id={"dirReturnCheck"} className={"material-symbols-outlined text-[22px] text-light-outline"} aria-hidden={"true"}>{"radio_button_unchecked"}</span>
            </button>
          </div>
          <div className={"flex items-center gap-gutter-xs text-label-sm text-light-on-surface-variant pt-1"}>
            <span className={"material-symbols-outlined text-[16px] text-light-purple shrink-0"} aria-hidden={"true"}>{"info"}</span>
            <span data-i18n={"separateBookingNotice"}>{" Outbound and return journeys are booked separately, and each journey has its own digital ticket and QR Code. "}</span>
          </div>
        </div>
        <form id={"searchTripsForm"} className={"pt-gutter-md border-t border-light-outline-variant grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-end"}>
          <label className={"md:col-span-3 flex flex-col gap-gutter-xs"}>
            <span className={"text-label-lg text-light-on-surface"} data-i18n={"universityLabel"}>{"University"}</span>
            <select id={"universitySelect"} className={"w-full min-h-12 px-gutter-md py-gutter-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-purple focus:ring-2 focus:ring-light-purple/20"}>
              <option value={"all"} data-i18n={"univOptAll"}>{"[All Universities Placeholder]"}</option>
              <option value={"univ-a"} data-i18n={"univOptA"}>{"[University Placeholder A]"}</option>
              <option value={"univ-b"} data-i18n={"univOptB"}>{"[University Placeholder B]"}</option>
            </select>
          </label>
          <label className={"md:col-span-3 flex flex-col gap-gutter-xs"}>
            <span className={"text-label-lg text-light-on-surface"} data-i18n={"routeLabel"}>{"Route"}</span>
            <select id={"routeSelect"} className={"w-full min-h-12 px-gutter-md py-gutter-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-purple focus:ring-2 focus:ring-light-purple/20"}>
              <option value={"all"} data-i18n={"routeOptAll"}>{"[All Available Routes]"}</option>
              <option value={"route-1"} data-i18n={"routeOpt1"}>{"[Sample Route 1]"}</option>
              <option value={"route-2"} data-i18n={"routeOpt2"}>{"[Sample Route 2]"}</option>
              <option value={"none"} data-i18n={"routeOptNone"}>{"[No Matching Route Demo]"}</option>
            </select>
          </label>
          <label className={"md:col-span-3 flex flex-col gap-gutter-xs"}>
            <span className={"text-label-lg text-light-on-surface"} data-i18n={"dateLabel"}>{"Travel Date"}</span>
            <input id={"travelDateInput"} type={"date"} defaultValue={"2026-12-28"} className={"w-full min-h-12 px-gutter-md py-gutter-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-purple focus:ring-2 focus:ring-light-purple/20"} />
          </label>
          <div className={"md:col-span-3"}>
            <button type={"submit"} className={"w-full inline-flex items-center justify-center gap-gutter-xs min-h-12 px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors duration-state-change"}>
              <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"search"}</span>
              <span className={"text-label-lg"} data-i18n={"searchTripsBtn"}>{"Search Trips"}</span>
            </button>
          </div>
        </form>
      </section>
      <section className={"flex flex-col gap-gutter-md"}>
        <div className={"flex flex-wrap items-center justify-between gap-gutter-sm"}>
          <div className={"flex flex-wrap items-center gap-gutter-sm"}>
            <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"availableTripsHeading"}>{"Available Trips"}</h2>
            <span id={"availableTripsDirectionBadge"} className={"inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"dirBadgeOutbound"}>{"Outbound Trip"}</span>
          </div>
        </div>
        <div id={"loadingTripsState"} hidden={true} className={"bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm"}>
          <span className={"material-symbols-outlined text-[32px] text-light-purple animate-spin"} aria-hidden={"true"}>{"progress_activity"}</span>
          <span className={"font-title text-title-md text-light-primary"} data-i18n={"loadingText"}>{"Searching available trips..."}</span>
        </div>
        <div id={"emptyTripsState"} hidden={true} className={"bg-light-surface rounded-xl border border-dashed border-light-purple-border p-gutter-xl text-center flex flex-col items-center gap-gutter-md"}>
          <div className={"w-12 h-12 rounded-full bg-light-purple-container flex items-center justify-center"}>
            <span className={"material-symbols-outlined text-[24px] text-light-purple"} aria-hidden={"true"}>{"search_off"}</span>
          </div>
          <div className={"flex flex-col gap-gutter-xs"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"emptyTitle"}>{"No trips available"}</h3>
            <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"emptySubtitle"}>{" Try changing your university, route, or travel date. "}</p>
          </div>
        </div>
        <div id={"tripsListContainer"} className={"flex flex-col gap-gutter-md"}>
          <article data-trip-id={"trip-1"} className={"trip-card bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg transition-colors"}>
            <div className={"flex flex-col gap-gutter-md flex-1"}>
              <div className={"flex flex-wrap items-center gap-gutter-sm"}>
                <div className={"w-10 h-10 rounded-lg bg-light-purple-container border border-light-purple-border flex items-center justify-center shrink-0"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"directions_bus"}</span>
                </div>
                <div className={"flex flex-col"}>
                  <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"trip1Route"}>{"[Sample Route Name A]"}</h3>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"trip1UnivBus"}>{"[University Campus Placeholder] · [Bus Info Placeholder]"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"} data-i18n={"trip1Date"}>{"[Travel Date Placeholder]"}</span>
                </div>
                <span className={"ms-auto lg:ms-gutter-sm px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm tabular-nums"} data-i18n={"trip1Seats"}>{"[Available Seats]"}</span>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs border-t border-light-outline-variant/60"}>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"departureLabel"}>{"Departure"}</span>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"trip1DepTime"}>{"[Departure Time]"}</span>
                  <span className={"text-body-md text-light-on-surface-variant"} data-i18n={"trip1DepLoc"}>{"[Departure Location]"}</span>
                </div>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"arrivalLabel"}>{"Arrival"}</span>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"trip1ArrTime"}>{"[Arrival Time]"}</span>
                  <span className={"text-body-md text-light-on-surface-variant"} data-i18n={"trip1ArrLoc"}>{"[Arrival Location]"}</span>
                </div>
              </div>
            </div>
            <div className={"flex sm:flex-row lg:flex-col items-center lg:items-end justify-between gap-gutter-md pt-gutter-md lg:pt-0 border-t lg:border-t-0 lg:border-s border-light-outline-variant lg:ps-gutter-lg shrink-0"}>
              <div className={"flex flex-col lg:items-end"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"priceLabel"}>{"Ticket Price"}</span>
                <span className={"font-headline text-headline-md text-light-primary tabular-nums"} data-i18n={"trip1Price"}>{"[Ticket Price]"}</span>
              </div>
              <button type={"button"} data-select-trip={"trip-1"} className={"select-trip-btn inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors"}>
                <span className={"text-label-lg"} data-i18n={"selectTripBtn"}>{"Select Trip"}</span>
              </button>
            </div>
          </article>
          <article data-trip-id={"trip-2"} className={"trip-card bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg transition-colors"}>
            <div className={"flex flex-col gap-gutter-md flex-1"}>
              <div className={"flex flex-wrap items-center gap-gutter-sm"}>
                <div className={"w-10 h-10 rounded-lg bg-light-purple-container border border-light-purple-border flex items-center justify-center shrink-0"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"directions_bus"}</span>
                </div>
                <div className={"flex flex-col"}>
                  <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"trip2Route"}>{"[Sample Route Name B]"}</h3>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"trip2UnivBus"}>{"[University Campus Placeholder] · [Bus Info Placeholder]"}</span>
                  <span className={"text-label-sm text-light-on-surface-variant tabular-nums"} data-i18n={"trip2Date"}>{"[Travel Date Placeholder]"}</span>
                </div>
                <span className={"ms-auto lg:ms-gutter-sm px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm tabular-nums"} data-i18n={"trip2Seats"}>{"[Available Seats]"}</span>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs border-t border-light-outline-variant/60"}>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"departureLabel"}>{"Departure"}</span>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"trip2DepTime"}>{"[Departure Time]"}</span>
                  <span className={"text-body-md text-light-on-surface-variant"} data-i18n={"trip2DepLoc"}>{"[Departure Location]"}</span>
                </div>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"arrivalLabel"}>{"Arrival"}</span>
                  <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"trip2ArrTime"}>{"[Arrival Time]"}</span>
                  <span className={"text-body-md text-light-on-surface-variant"} data-i18n={"trip2ArrLoc"}>{"[Arrival Location]"}</span>
                </div>
              </div>
            </div>
            <div className={"flex sm:flex-row lg:flex-col items-center lg:items-end justify-between gap-gutter-md pt-gutter-md lg:pt-0 border-t lg:border-t-0 lg:border-s border-light-outline-variant lg:ps-gutter-lg shrink-0"}>
              <div className={"flex flex-col lg:items-end"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"priceLabel"}>{"Ticket Price"}</span>
                <span className={"font-headline text-headline-md text-light-primary tabular-nums"} data-i18n={"trip2Price"}>{"[Ticket Price]"}</span>
              </div>
              <button type={"button"} data-select-trip={"trip-2"} className={"select-trip-btn inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors"}>
                <span className={"text-label-lg"} data-i18n={"selectTripBtn"}>{"Select Trip"}</span>
              </button>
            </div>
          </article>
        </div>
      </section>
      <section id={"selectedTripSummary"} hidden={true} className={"bg-light-surface rounded-xl border-2 border-light-purple p-gutter-lg md:p-gutter-xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg"}>
        <div className={"flex flex-col gap-gutter-xs"}>
          <span className={"inline-flex items-center self-start gap-1.5 px-3 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container text-label-sm"}>
            <span className={"material-symbols-outlined text-[16px] text-light-purple"} aria-hidden={"true"}>{"check_circle"}</span>
            <span data-i18n={"selectedSummaryBadge"}>{"Selected Trip Summary"}</span>
          </span>
          <h3 id={"summaryRouteTitle"} className={"font-title text-title-lg text-light-primary"}>{"[Sample Route Name A]"}</h3>
          <p id={"summaryDetails"} className={"text-body-md text-light-on-surface-variant"}>{" [Departure Location] → [Arrival Location] · [Travel Date Placeholder] · [Departure Time] "}</p>
        </div>
        <div className={"flex flex-wrap items-center gap-gutter-lg"}>
          <div className={"flex flex-col"}>
            <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"priceLabel"}>{"Ticket Price"}</span>
            <span id={"summaryPrice"} className={"font-headline text-headline-md text-light-primary tabular-nums"}>{"[Ticket Price]"}</span>
          </div>
          <a id={"continuePaymentBtn"} href={"/student/booking/payment"} className={"inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-xl py-gutter-sm rounded-full bg-light-purple text-light-on-purple hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors"}>
            <span className={"text-label-lg"} data-i18n={"continuePaymentBtn"}>{"Continue to Payment"}</span>
            <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
          </a>
        </div>
      </section>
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
