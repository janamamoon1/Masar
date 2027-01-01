import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/Dashboard.js';
import PortalSidebar from '../../components/layout/PortalSidebar.jsx';
import asset0 from '../../assets/stitch/masar-logo.png';
import asset1 from '../../assets/stitch/student-dashboard-illustration.png';

// Visual structure converted from the team's approved Stitch export.
export default function Dashboard() {
  return <PageFrame init={init} title={"Student Dashboard — MASAR"} section="student">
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
          <span className={"hidden lg:inline-block font-title text-title-md text-light-primary"} data-i18n={"navDashboard"}>{"Dashboard"}</span>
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
          <a href={"/student/dashboard"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-purple bg-light-purple-container/60"} data-i18n={"navDashboard"}>{"Dashboard"}</a>
          <a href={"/student/trips"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navBrowseTrips"}>{"Browse Trips"}</a>
          <a href={"/student/tickets"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navMyTickets"}>{"My Tickets"}</a>
          <a href={"/student/history"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navBookingHistory"}>{"Booking History"}</a>
          <a href={"/student/profile"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navMyProfile"}>{"My Profile"}</a>
          <a href={"/login"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-error hover:bg-light-error-container"} data-i18n={"signOut"}>{"Sign Out"}</a>
        </nav>
      </div>
    </header>
    <main className={"flex-1 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl"}>
      <section className={"relative overflow-hidden rounded-xl border border-light-purple-border bg-light-surface shadow-sm"}>
        <img src={asset1} alt={""} aria-hidden={"true"} className={"absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none rtl:-scale-x-100"} />
        <div aria-hidden={"true"} className={"absolute inset-0 bg-light-surface/85 md:bg-transparent md:bg-gradient-to-r md:from-light-surface md:via-light-surface/90 md:to-transparent rtl:md:bg-gradient-to-l pointer-events-none"}></div>
        <div className={"relative z-10 p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-12 items-center gap-gutter-lg"}>
          <div className={"md:col-span-7 flex flex-col items-start gap-gutter-md"}>
            <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
              <span className={"material-symbols-outlined text-[16px] text-light-purple"} aria-hidden={"true"}>{"waving_hand"}</span>
              <span data-i18n={"welcomeBadge"}>{"Student Portal"}</span>
            </span>
            <div className={"flex flex-col gap-gutter-xs"}>
              <h1 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"welcomeTitle"}>{" Welcome back, [Student Name]! "}</h1>
              <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"welcomeSubtitle"}>{" Manage your university bus trips and tickets easily with MASAR. "}</p>
            </div>
            <a href={"/student/trips"} className={"inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change shadow-sm"}>
              <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"directions_bus"}</span>
              <span className={"text-label-lg"} data-i18n={"bookTripBtn"}>{"Book a Trip"}</span>
            </a>
          </div>
          <div className={"hidden md:block md:col-span-5 min-h-[180px]"} aria-hidden={"true"}></div>
        </div>
      </section>
      <section className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"}>
        <div className={"lg:col-span-8 flex flex-col gap-gutter-md"}>
          <div className={"flex items-center justify-between gap-gutter-sm"}>
            <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"upcomingTripHeading"}>{"Upcoming Trip"}</h2>
            <button id="toggleEmptyTripBtn" type="button" className="text-label-lg text-light-purple hover:underline">Preview empty state</button>
          </div>
          <article id={"upcomingTripCard"} className={"bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-lg"}>
            <div className={"flex flex-wrap items-start justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant"}>
              <div className={"flex items-center gap-gutter-md"}>
                <div className={"w-12 h-12 rounded-lg bg-light-purple-container border border-light-purple-border flex items-center justify-center shrink-0"}>
                  <span className={"material-symbols-outlined text-[24px] text-light-purple"} aria-hidden={"true"}>{"directions_bus"}</span>
                </div>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"universityDestLabel"}>{"University / Destination"}</span>
                  <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"sampleDestination"}>{"[University Campus Destination]"}</h3>
                </div>
              </div>
              <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>{"check_circle"}</span>
                <span data-i18n={"statusConfirmed"}>{"Confirmed"}</span>
              </span>
            </div>
            <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter-md"}>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Bus Route"}</span>
                <span className={"font-title text-title-md text-light-primary"} data-i18n={"sampleRoute"}>{"[Route Placeholder]"}</span>
              </div>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"dateLabel"}>{"Travel Date"}</span>
                <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"sampleDate"}>{"[Travel Date]"}</span>
              </div>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"timeLabel"}>{"Departure Time"}</span>
                <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"sampleTime"}>{"[Departure Time]"}</span>
              </div>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"pointLabel"}>{"Departure Point"}</span>
                <span className={"font-title text-title-md text-light-primary"} data-i18n={"samplePoint"}>{"[Departure Point]"}</span>
              </div>
            </div>
            <div className={"flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant"}>
              <span className={"text-body-md text-light-on-surface-variant"} data-i18n={"ticketReadyHint"}>{" Your digital QR ticket is available in My Tickets. "}</span>
              <a href={"/student/ticket"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors duration-state-change"}>
                <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"confirmation_number"}</span>
                <span className={"text-label-lg"} data-i18n={"viewTicketBtn"}>{"View Ticket"}</span>
              </a>
            </div>
          </article>
          <div id={"emptyTripCard"} hidden={true} className={"bg-light-surface rounded-xl border border-dashed border-light-purple-border p-gutter-xl text-center flex flex-col items-center gap-gutter-md"}>
            <div className={"w-12 h-12 rounded-full bg-light-purple-container flex items-center justify-center"}>
              <span className={"material-symbols-outlined text-[24px] text-light-purple"} aria-hidden={"true"}>{"event_busy"}</span>
            </div>
            <div className={"flex flex-col gap-gutter-xs"}>
              <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"emptyTripTitle"}>{"No upcoming trips yet."}</h3>
              <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"emptyTripSubtitle"}>{" Explore available bus trips and book your next journey. "}</p>
            </div>
            <a href={"/student/trips"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple transition-colors"}>
              <span className={"text-label-lg"} data-i18n={"bookTripBtn"}>{"Book a Trip"}</span>
            </a>
          </div>
        </div>
        <div id={"quick-actions"} className={"lg:col-span-4 flex flex-col gap-gutter-md scroll-mt-20"}>
          <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"quickActionsHeading"}>{"Quick Actions"}</h2>
          <div className={"flex flex-col gap-gutter-sm"}>
            <a href={"/student/trips"} className={"bg-light-surface rounded-xl border border-light-outline-variant hover:border-light-purple p-gutter-md flex items-center justify-between gap-gutter-md shadow-sm transition-colors group"}>
              <div className={"flex items-center gap-gutter-md"}>
                <div className={"w-10 h-10 rounded-lg bg-light-purple-container border border-light-purple-border flex items-center justify-center shrink-0"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"search"}</span>
                </div>
                <span className={"font-title text-title-md text-light-primary group-hover:text-light-purple transition-colors"} data-i18n={"actionBrowseTrips"}>{"Browse Available Trips"}</span>
              </div>
              <span className={"material-symbols-outlined text-[20px] text-light-outline rtl:rotate-180"} aria-hidden={"true"}>{"chevron_right"}</span>
            </a>
            <a href={"/student/tickets"} className={"bg-light-surface rounded-xl border border-light-outline-variant hover:border-light-purple p-gutter-md flex items-center justify-between gap-gutter-md shadow-sm transition-colors group"}>
              <div className={"flex items-center gap-gutter-md"}>
                <div className={"w-10 h-10 rounded-lg bg-light-primary-container flex items-center justify-center shrink-0"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-secondary"} aria-hidden={"true"}>{"confirmation_number"}</span>
                </div>
                <span className={"font-title text-title-md text-light-primary group-hover:text-light-purple transition-colors"} data-i18n={"actionViewTickets"}>{"View My Tickets"}</span>
              </div>
              <span className={"material-symbols-outlined text-[20px] text-light-outline rtl:rotate-180"} aria-hidden={"true"}>{"chevron_right"}</span>
            </a>
            <a href={"/student/profile"} className={"bg-light-surface rounded-xl border border-light-outline-variant hover:border-light-purple p-gutter-md flex items-center justify-between gap-gutter-md shadow-sm transition-colors group"}>
              <div className={"flex items-center gap-gutter-md"}>
                <div className={"w-10 h-10 rounded-lg bg-light-purple-container border border-light-purple-border flex items-center justify-center shrink-0"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"manage_accounts"}</span>
                </div>
                <span className={"font-title text-title-md text-light-primary group-hover:text-light-purple transition-colors"} data-i18n={"actionEditProfile"}>{"Edit My Profile"}</span>
              </div>
              <span className={"material-symbols-outlined text-[20px] text-light-outline rtl:rotate-180"} aria-hidden={"true"}>{"chevron_right"}</span>
            </a>
          </div>
        </div>
      </section>
      <section id={"my-tickets"} className={"flex flex-col gap-gutter-md scroll-mt-20"}>
        <div className={"flex items-center justify-between gap-gutter-sm"}>
          <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"myTicketsHeading"}>{"My Tickets Overview"}</h2>
          <a href={"/student/tickets"} className={"inline-flex items-center gap-1 text-label-lg text-light-purple hover:underline"}>
            <span data-i18n={"viewAllTickets"}>{"View All Tickets"}</span>
            <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
          </a>
        </div>
        <div className={"grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-stretch"}>
          <div className={"h-full bg-light-surface rounded-xl border border-light-purple-border p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-md"}>
            <div className={"flex flex-col gap-gutter-xs"}>
              <span className={"text-label-lg text-light-on-surface-variant"} data-i18n={"upcomingTicketsLabel"}>{"Upcoming Tickets"}</span>
              <span className={"font-headline text-headline-md md:text-headline-lg text-light-primary tabular-nums"}>{"2"}</span>
            </div>
            <div className={"w-12 h-12 rounded-lg bg-light-purple-container border border-light-purple-border flex items-center justify-center shrink-0"}>
              <span className={"material-symbols-outlined text-[24px] text-light-purple"} aria-hidden={"true"}>{"upcoming"}</span>
            </div>
          </div>
          <div className={"h-full bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-md"}>
            <div className={"flex flex-col gap-gutter-xs"}>
              <span className={"text-label-lg text-light-on-surface-variant"} data-i18n={"usedTicketsLabel"}>{"Used Tickets"}</span>
              <span className={"font-headline text-headline-md md:text-headline-lg text-light-primary tabular-nums"}>{"8"}</span>
            </div>
            <div className={"w-12 h-12 rounded-lg bg-light-primary-container flex items-center justify-center shrink-0"}>
              <span className={"material-symbols-outlined text-[24px] text-light-secondary"} aria-hidden={"true"}>{"task_alt"}</span>
            </div>
          </div>
          <div className={"h-full bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-md"}>
            <div className={"flex flex-col gap-gutter-xs"}>
              <span className={"text-label-lg text-light-on-surface-variant"} data-i18n={"cancelledTicketsLabel"}>{"Cancelled Tickets"}</span>
              <span className={"font-headline text-headline-md md:text-headline-lg text-light-primary tabular-nums"}>{"1"}</span>
            </div>
            <div className={"w-12 h-12 rounded-lg bg-light-surface-variant flex items-center justify-center shrink-0"}>
              <span className={"material-symbols-outlined text-[24px] text-light-outline"} aria-hidden={"true"}>{"cancel"}</span>
            </div>
          </div>
        </div>
      </section>
      <section id={"booking-history"} className={"flex flex-col gap-gutter-md scroll-mt-20"}>
        <div className={"flex items-center justify-between gap-gutter-sm"}>
          <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"recentActivityHeading"}>{"Recent Booking Activity"}</h2>
          <a href={"/student/history"} className={"inline-flex items-center gap-1 text-label-lg text-light-purple hover:underline"}>
            <span data-i18n={"viewBookingHistory"}>{"View Booking History"}</span>
            <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
          </a>
        </div>
        <div className={"bg-light-surface rounded-xl border border-light-outline-variant shadow-sm overflow-hidden"}>
          <div className={"overflow-x-auto"}>
            <table className={"w-full text-start border-collapse"}>
              <thead>
                <tr className={"border-b border-light-outline-variant bg-light-surface-variant/60"}>
                  <th scope={"col"} className={"px-gutter-lg py-gutter-sm text-start text-label-lg text-light-on-surface-variant"} data-i18n={"colTripRoute"}>{"Trip / Route"}</th>
                  <th scope={"col"} className={"px-gutter-lg py-gutter-sm text-start text-label-lg text-light-on-surface-variant"} data-i18n={"colTravelDate"}>{"Travel Date"}</th>
                  <th scope={"col"} className={"px-gutter-lg py-gutter-sm text-start text-label-lg text-light-on-surface-variant"} data-i18n={"colBookingStatus"}>{"Booking Status"}</th>
                </tr>
              </thead>
              <tbody className={"divide-y divide-light-outline-variant"}>
                <tr>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-primary"} data-i18n={"sampleActivity1Route"}>{"[Sample Route Placeholder 1]"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"sampleActivity1Date"}>{"[Sample Date 1]"}</td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"} data-i18n={"statusConfirmed"}>{"Confirmed"}</span>
                  </td>
                </tr>
                <tr>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-primary"} data-i18n={"sampleActivity2Route"}>{"[Sample Route Placeholder 2]"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"sampleActivity2Date"}>{"[Sample Date 2]"}</td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"} data-i18n={"statusConfirmed"}>{"Confirmed"}</span>
                  </td>
                </tr>
                <tr>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-primary"} data-i18n={"sampleActivity3Route"}>{"[Sample Route Placeholder 3]"}</td>
                  <td className={"px-gutter-lg py-gutter-md text-body-md text-light-on-surface-variant tabular-nums"} data-i18n={"sampleActivity3Date"}>{"[Sample Date 3]"}</td>
                  <td className={"px-gutter-lg py-gutter-md"}>
                    <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-surface-variant text-light-on-surface-variant text-label-sm"} data-i18n={"statusCancelled"}>{"Cancelled"}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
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
