import asset1 from '../../assets/stitch/my-digital-ticket-illustration.png';
import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/DigitalTicket.js';
import PortalSidebar from '../../components/layout/PortalSidebar.jsx';
import asset0 from '../../assets/stitch/masar-logo.png';

// Visual structure converted from the team's approved Stitch export.
export default function DigitalTicket() {
  return <PageFrame init={init} title={"My Digital Ticket — MASAR"} section="student">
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
          <span className={"hidden lg:inline-block font-title text-title-md text-light-primary"} data-i18n={"topBarTitle"}>{"My Digital Ticket"}</span>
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
      <section className={"flex flex-col md:flex-row md:items-end justify-between gap-gutter-md"}>
        <div className={"flex flex-col gap-gutter-xs"}>
          <span className={"inline-flex items-center self-start gap-1.5 px-3 py-1 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
            <span className={"material-symbols-outlined text-[16px]"} aria-hidden={"true"}>{"check_circle"}</span>
            <span data-i18n={"paymentSuccessBadge"}>{"Payment Successful"}</span>
          </span>
          <h1 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"pageTitle"}>{" My Digital Ticket "}</h1>
          <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"pageSubtitle"}>{" Your university bus ticket is ready. Present your QR code to the bus operator when boarding. "}</p>
        </div>
        <div className={"flex flex-col gap-1 self-start md:self-auto shrink-0"}>
          <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"statusPreviewLabel"}>{"Ticket Status"}</span>
          <div className={"inline-flex flex-wrap sm:flex-nowrap rounded-full bg-light-surface border border-light-outline-variant p-0.5 gap-0.5"} role={"group"} aria-label={"Ticket Status Variations"}>
            <button type={"button"} data-status-opt={"valid"} aria-pressed={"true"} className={"status-opt-btn px-gutter-md py-1 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors whitespace-nowrap"} data-i18n={"statusValid"}>{"Valid"}</button>
            <button type={"button"} data-status-opt={"used"} aria-pressed={"false"} className={"status-opt-btn px-gutter-md py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"statusUsed"}>{"Used"}</button>
            <button type={"button"} data-status-opt={"cancelled"} aria-pressed={"false"} className={"status-opt-btn px-gutter-md py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"statusCancelled"}>{"Cancelled"}</button>
            <button type={"button"} data-status-opt={"expired"} aria-pressed={"false"} className={"status-opt-btn px-gutter-md py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"statusExpired"}>{"Expired"}</button>
          </div>
        </div>
      </section>
      <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"}>
        <div className={"lg:col-span-7 flex flex-col gap-gutter-lg"}>
          <article id={"digitalTicketCard"} className={"bg-light-surface rounded-xl border-2 border-light-purple-border shadow-md overflow-hidden flex flex-col"}>
            <div className={"bg-light-primary text-light-on-primary px-gutter-lg md:px-gutter-xl py-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm"}>
              <div className={"flex items-center gap-gutter-sm"}>
                <img src={asset0} alt={"MASAR Logo"} className={"w-9 h-9 object-contain rounded-md bg-light-surface p-1"} />
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-light-on-primary tracking-wider"} data-i18n={"brandName"}>{"MASAR"}</span>
                  <span className={"text-label-sm text-dark-primary tabular-nums"} data-i18n={"ticketIdText"}>{"Ticket ID: [Ticket ID Placeholder]"}</span>
                </div>
              </div>
              <div className={"flex items-center gap-gutter-xs"}>
                <span id={"ticketDirectionBadge"} className={"inline-flex items-center px-3 py-1 rounded-full bg-light-purple text-light-on-purple text-label-sm"} data-i18n={"directionOutbound"}>{" Outbound Trip "}</span>
                <span id={"ticketStatusBadge"} className={"inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-success-container text-light-on-success-container text-label-sm"}>
                  <span id={"ticketStatusIcon"} className={"material-symbols-outlined text-[15px]"} aria-hidden={"true"}>{"check_circle"}</span>
                  <span id={"ticketStatusText"} data-i18n={"statusValid"}>{"Valid"}</span>
                </span>
              </div>
            </div>
            <div className={"p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"}>
              <div className={"grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"}>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"studentLabel"}>{"Student Name"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"studentNamePlaceholder"}>{"[Student Name]"}</span>
                </div>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"univLabel"}>{"University / Destination"}</span>
                  <span id={"ticketUniversity"} className={"font-title text-title-md text-light-primary"} data-i18n={"sampleUniv"}>{"[University Campus Placeholder]"}</span>
                </div>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"routeLabel"}>{"Bus Route"}</span>
                  <span id={"ticketRoute"} className={"font-title text-title-md text-light-primary"} data-i18n={"sampleRoute"}>{"[Sample Route Name A]"}</span>
                </div>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"dateLabel"}>{"Travel Date"}</span>
                  <span id={"ticketDate"} className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"sampleDate"}>{"[Travel Date Placeholder]"}</span>
                </div>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"depTimeLabel"}>{"Departure Time"}</span>
                  <span id={"ticketDepTime"} className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"sampleDepTime"}>{"[Departure Time]"}</span>
                </div>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"priceLabel"}>{"Ticket Price"}</span>
                  <span id={"ticketPrice"} className={"font-title text-title-md text-light-purple tabular-nums"} data-i18n={"samplePrice"}>{"[Ticket Price]"}</span>
                </div>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"depLocLabel"}>{"Departure Location"}</span>
                  <span id={"ticketDepLoc"} className={"font-title text-title-md text-light-primary"} data-i18n={"sampleDepLoc"}>{"[Departure Location]"}</span>
                </div>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"arrLocLabel"}>{"Arrival Location"}</span>
                  <span id={"ticketArrLoc"} className={"font-title text-title-md text-light-primary"} data-i18n={"sampleArrLoc"}>{"[Arrival Location]"}</span>
                </div>
              </div>
              <div className={"border-t-2 border-dashed border-light-outline-variant"}></div>
              <div className={"flex flex-col sm:flex-row items-center gap-gutter-lg"}>
                <div className={"relative p-gutter-md rounded-xl bg-light-background border border-light-purple-border flex items-center justify-center shrink-0"}>
                  <div id={"qrCodeGraphic"} className={"p-gutter-sm rounded-lg bg-light-surface border border-light-outline-variant transition-opacity"}>
                    <svg width={"144"} height={"144"} viewBox={"0 0 29 29"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"} role={"img"} aria-label={"Placeholder QR code for boarding verification"}>
                      <rect width={"29"} height={"29"} fill={"#FFFFFF"}></rect>
                      <path fill={"#0B2559"} d={"M1 1h7v7H1V1zm1 1v5h5V2H2zm1 1h3v3H3V3z"}></path>
                      <path fill={"#0B2559"} d={"M21 1h7v7h-7V1zm1 1v5h5V2h-5zm1 1h3v3h-3V3z"}></path>
                      <path fill={"#0B2559"} d={"M1 21h7v7H1v-7zm1 1v5h5v-5H2zm1 1h3v3H3v-3z"}></path>
                      <path fill={"#0B2559"} d={"M10 2h2v2h-2V2zm4 0h1v2h-1V2zm3 1h2v1h-2V3zm-7 3h3v1h-3V6zm5 0h2v2h-2V6zm4 1h1v2h-1V7zM9 9h2v2H9V9zm4 0h2v1h-2V9zm4 0h2v2h-2V9zM2 10h2v2H2v-2zm4 0h2v1H6v-1zm15 0h2v2h-2v-2zm4 0h2v1h-2v-1zM2 14h1v2H2v-2zm3 0h2v2H5v-2zm4 0h2v1H9v-1zm4-1h2v3h-2v-3zm4 1h2v2h-2v-2zm4 0h2v1h-2v-1zm4 0h2v2h-2v-2zM2 18h2v1H2v-1zm4-1h2v2H6v-2zm4 1h2v2h-2v-2zm4 0h1v2h-1v-2zm3-1h2v2h-2v-2zm4 1h3v1h-3v-1zm4 0h2v2h-2v-2zM10 22h2v2h-2v-2zm4 0h2v1h-2v-1zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm-12 3h1v2h-1v-2zm3 0h2v2h-2v-2zm4 0h2v2h-2v-2zm4 1h2v1h-2v-1z"}></path>
                      <path fill={"#6D28D9"} d={"M20 20h3v3h-3v-3z"}></path>
                    </svg>
                  </div>
                  <div id={"qrInactiveOverlay"} hidden={true} className={"absolute inset-0 rounded-xl bg-light-surface/85 backdrop-blur-[1px] flex flex-col items-center justify-center p-gutter-sm text-center gap-1"}>
                    <span id={"qrOverlayIcon"} className={"material-symbols-outlined text-[28px] text-light-error"} aria-hidden={"true"}>{"block"}</span>
                    <span id={"qrOverlayLabel"} className={"px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm"}>{"Used"}</span>
                  </div>
                </div>
                <div className={"flex flex-col gap-gutter-sm text-center sm:text-start"}>
                  <div className={"flex flex-col gap-gutter-xs"}>
                    <span className={"font-title text-title-md text-light-primary"} data-i18n={"qrInstructionTitle"}>{" Show this QR code to the bus operator when boarding. "}</span>
                    <p id={"statusDetailNote"} className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"qrOneTimeNote"}>{" This QR code contains the necessary booking and trip information for verification without exposing sensitive personal information. The driver scans it so the system can verify the ticket and its trip details before accepting it. After the first successful scan, the ticket status changes to Used and it cannot be accepted again. "}</p>
                  </div>
                  <div className={"inline-flex items-center self-center sm:self-start gap-1.5 px-3 py-1 rounded-full bg-light-purple-container/60 border border-light-purple-border text-label-sm text-light-on-purple-container"}>
                    <span className={"material-symbols-outlined text-[15px] text-light-purple"} aria-hidden={"true"}>{"verified_user"}</span>
                    <span data-i18n={"tokenPlaceholderLabel"}>{"Verified Trip & Booking QR"}</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <div className={"flex flex-wrap items-center gap-gutter-md"}>
            <a href={"/student/tickets"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-12 px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors duration-state-change"}>
              <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_back"}</span>
              <span className={"text-label-lg"} data-i18n={"backMyTicketsBtn"}>{"Back to My Tickets"}</span>
            </a>
            <a href={"/student/history"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-12 px-gutter-lg py-gutter-sm rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors"}>
              <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"history"}</span>
              <span className={"text-label-lg"} data-i18n={"viewHistoryBtn"}>{"View Booking History"}</span>
            </a>
          </div>
        </div>
        <aside className={"lg:col-span-5"}>
  <div className={"bg-light-surface rounded-xl border border-light-purple-border p-gutter-md shadow-sm flex flex-col gap-gutter-md"}>
    <div className={"rounded-lg bg-light-background overflow-hidden border border-light-outline-variant/60"}>
      <img src={asset1} alt={"3D floating digital bus ticket with QR visual element and modern shuttle bus"} className={"w-full h-auto object-cover"} />
    </div>
    <div className={"px-gutter-xs pb-gutter-xs flex flex-col gap-gutter-xs"}>
      <span className={"font-title text-title-md text-light-primary"} data-i18n={"visualTitle"}>{"Single-Use Boarding Pass"}</span>
      <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"visualDesc"}>{" Outbound and return journeys each have their own separate ticket and QR Code, and each ticket is verified independently. Once scanned successfully, the ticket status changes to Used and a second scan cannot succeed. "}</p>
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
