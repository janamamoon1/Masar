import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/QRScanner.js';
import PortalSidebar from '../../components/layout/PortalSidebar.jsx';
import asset0 from '../../assets/stitch/masar-logo.png';
import asset1 from '../../assets/stitch/qr-ticket-scanner-illustration.png';

// Visual structure converted from the team's approved Stitch export.
export default function QRScanner() {
  return <PageFrame init={init} title={"QR Ticket Scanner — MASAR Operator Portal"} section="operator">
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
            <span className={"font-title text-title-md text-light-primary"} data-i18n={"topBarTitle"}>{"QR Ticket Scanner"}</span>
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
          <a href={"/operator/scanner"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-purple bg-light-purple-container/60"} data-i18n={"navQrScanner"}>{"QR Scanner"}</a>
          <a href={"/operator/history"} data-owner-only={"true"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navValidationHistory"}>{"Validation History"}</a>
          <a href={"/"} className={"flex flex-wrap items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-error hover:bg-light-error-container"} data-i18n={"signOut"}>{"Sign Out"}</a>
        </nav>
      </div>
    </header>
    <main className={"relative flex-1 overflow-hidden"}>
      <div aria-hidden={"true"} className={"pointer-events-none select-none absolute inset-0 z-0"}>
        <img src={asset1} alt={""} className={"w-full h-full object-cover object-center rtl:scale-x-[-1] opacity-90"} />
        <div className={"absolute inset-0 bg-gradient-to-r from-light-background/95 via-light-background/80 to-light-background/50 rtl:bg-gradient-to-l"}></div>
      </div>
      <div className={"relative z-10 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg"}>
        <section className={"flex flex-col gap-gutter-xs"}>
          <div>
            <a href={"/operator/trips"} className={"inline-flex items-center gap-1.5 text-label-lg text-light-purple hover:text-light-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple rounded-md px-1 py-0.5"}>
              <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_back"}</span>
              <span data-i18n={"backToTrips"}>{"Back to My Assigned Trips"}</span>
            </a>
          </div>
          <div className={"flex flex-wrap items-center gap-gutter-sm"}>
            <h1 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"pageTitle"}>{" QR Ticket Scanner "}</h1>
            <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
              <span className={"w-1.5 h-1.5 rounded-full bg-light-purple"}></span>
              <span data-i18n={"authorizedBadge"}>{"Authorized Operator"}</span>
            </span>
          </div>
          <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"pageSubtitle"}>{" Scan a passenger's digital ticket to verify its validity before boarding. "}</p>
        </section>
        <section aria-label={"Current Trip Information"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-md md:p-gutter-lg shadow-sm"}>
          <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm mb-gutter-sm border-b border-light-outline-variant"}>
            <div className={"flex items-center gap-gutter-xs"}>
              <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"directions_bus"}</span>
              <h2 className={"font-title text-title-md text-light-primary"} data-i18n={"currentTripHeading"}>{"Checking Tickets for This Trip"}</h2>
            </div>
            <a href={"/operator/passengers"} data-owner-only={"true"} className={"text-label-sm text-light-purple hover:underline"} data-i18n={"viewPassengerListLink"}>{"View Passenger List"}</a>
          </div>
          <div className={"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-md"}>
            <div className={"flex flex-col gap-0.5"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"tripRefLabel"}>{"Trip Reference"}</span>
              <span className={"font-title text-title-md text-light-primary tabular-nums"} data-i18n={"tripRefValue"}>{"[Trip Ref A]"}</span>
            </div>
            <div className={"flex flex-col gap-0.5 col-span-2 sm:col-span-2 lg:col-span-1"}>
              <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"universityLabel"}>{"University"}</span>
              <span className={"text-body-md text-light-primary"} data-i18n={"universityValue"}>{"[University Campus]"}</span>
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
          </div>
        </section>
        <section aria-label={"QR Camera Scanner"} className={"flex flex-col items-center gap-gutter-md"}>
          <div className={"w-full max-w-xl flex flex-wrap items-center justify-center gap-1.5 bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant rounded-2xl sm:rounded-full p-1.5"}>
            <button type={"button"} data-scanner-state={"ready"} aria-pressed={"true"} className={"scanner-state-tab px-3 py-1.5 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors whitespace-nowrap"} data-i18n={"tabReady"}>{"Camera Ready"}</button>
            <button type={"button"} data-scanner-state={"scanning"} aria-pressed={"false"} className={"scanner-state-tab px-3 py-1.5 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"tabScanning"}>{"Scanning"}</button>
            <button type={"button"} data-scanner-state={"permission"} aria-pressed={"false"} className={"scanner-state-tab px-3 py-1.5 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"tabPermission"}>{"Permission Required"}</button>
            <button type={"button"} data-scanner-state={"denied"} aria-pressed={"false"} className={"scanner-state-tab px-3 py-1.5 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"tabDenied"}>{"Access Denied"}</button>
            <button type={"button"} data-scanner-state={"error"} aria-pressed={"false"} className={"scanner-state-tab px-3 py-1.5 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"tabError"}>{"Camera Error"}</button>
            <button type={"button"} data-scanner-state={"verifying"} aria-pressed={"false"} className={"scanner-state-tab px-3 py-1.5 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"} data-i18n={"tabVerifying"}>{"Verifying"}</button>
          </div>
          <div className={"w-full max-w-xl bg-light-surface/95 backdrop-blur-md rounded-xl border border-light-outline-variant p-gutter-md sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md"}>
            <div id={"stateReady"} className={"scanner-panel flex flex-col gap-gutter-md"}>
              <div className={"relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-xl bg-light-primary overflow-hidden flex flex-col items-center justify-center p-gutter-md"}>
                <div aria-hidden={"true"} className={"absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,_#F3E8FF_1px,_transparent_1px)] [background-size:20px_20px]"}></div>
                <div className={"relative w-48 h-48 sm:w-56 sm:h-56 flex flex-col items-center justify-center"}>
                  <span aria-hidden={"true"} className={"absolute top-0 start-0 w-7 h-7 border-t-4 border-s-4 border-light-purple-container rounded-tl-lg"}></span>
                  <span aria-hidden={"true"} className={"absolute top-0 end-0 w-7 h-7 border-t-4 border-e-4 border-light-purple-container rounded-tr-lg"}></span>
                  <span aria-hidden={"true"} className={"absolute bottom-0 start-0 w-7 h-7 border-b-4 border-s-4 border-light-purple-container rounded-bl-lg"}></span>
                  <span aria-hidden={"true"} className={"absolute bottom-0 end-0 w-7 h-7 border-b-4 border-e-4 border-light-purple-container rounded-br-lg"}></span>
                  <div aria-hidden={"true"} className={"qr-scan-line absolute inset-x-3 h-0.5 bg-light-purple-container shadow-[0_0_12px_2px_rgba(221,214,254,0.85)]"}></div>
                  <span className={"w-14 h-14 rounded-full bg-light-surface/15 text-light-on-primary flex items-center justify-center backdrop-blur-sm"}>
                    <span className={"material-symbols-outlined text-[30px]"} aria-hidden={"true"}>{"photo_camera"}</span>
                  </span>
                </div>
                <div className={"absolute top-3 start-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-surface/15 text-light-on-primary text-label-sm backdrop-blur-sm"}>
                  <span className={"w-2 h-2 rounded-full bg-light-purple-container"}></span>
                  <span data-i18n={"cameraStandby"}>{"Camera Standby"}</span>
                </div>
              </div>
              <p className={"text-center text-body-md text-light-on-surface-variant"} data-i18n={"scanInstruction"}>{" Position the passenger's QR ticket inside the frame to scan it. "}</p>
              <button id={"startCameraBtn"} type={"button"} className={"w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-purple text-light-on-purple text-label-lg hover:bg-light-primary transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"}>
                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"videocam"}</span>
                <span data-i18n={"startCameraBtn"}>{"Start Camera"}</span>
              </button>
            </div>
            <div id={"stateScanning"} hidden={true} className={"scanner-panel flex flex-col gap-gutter-md"}>
              <div className={"relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-xl bg-light-primary overflow-hidden flex flex-col items-center justify-center p-gutter-md"}>
                <div aria-hidden={"true"} className={"absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#DDD6FE_1px,_transparent_1px)] [background-size:18px_18px]"}></div>
                <div className={"relative w-48 h-48 sm:w-56 sm:h-56 flex flex-col items-center justify-center"}>
                  <span aria-hidden={"true"} className={"absolute top-0 start-0 w-8 h-8 border-t-4 border-s-4 border-light-purple-container rounded-tl-lg"}></span>
                  <span aria-hidden={"true"} className={"absolute top-0 end-0 w-8 h-8 border-t-4 border-e-4 border-light-purple-container rounded-tr-lg"}></span>
                  <span aria-hidden={"true"} className={"absolute bottom-0 start-0 w-8 h-8 border-b-4 border-s-4 border-light-purple-container rounded-bl-lg"}></span>
                  <span aria-hidden={"true"} className={"absolute bottom-0 end-0 w-8 h-8 border-b-4 border-e-4 border-light-purple-container rounded-br-lg"}></span>
                  <div aria-hidden={"true"} className={"qr-scan-line absolute inset-x-3 h-0.5 bg-light-purple-container shadow-[0_0_14px_3px_rgba(221,214,254,0.9)]"}></div>
                  <span className={"material-symbols-outlined text-[42px] text-light-purple-container animate-pulse"} aria-hidden={"true"}>{"qr_code_2"}</span>
                </div>
                <div className={"absolute top-3 start-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-purple text-light-on-purple text-label-sm"}>
                  <span className={"w-2 h-2 rounded-full bg-light-on-purple animate-ping"}></span>
                  <span data-i18n={"liveFeedLabel"}>{"Live Camera"}</span>
                </div>
              </div>
              <div className={"flex items-center justify-center gap-2 text-body-md font-medium text-light-purple"}>
                <span className={"material-symbols-outlined text-[20px] animate-spin"} aria-hidden={"true"}>{"progress_activity"}</span>
                <span data-i18n={"lookingForQr"}>{"Looking for a QR ticket..."}</span>
              </div>
              <button id={"simulateDetectBtn"} type={"button"} className={"w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-purple transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"}>
                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"qr_code_scanner"}</span>
                <span data-i18n={"simulateDetectBtn"}>{"Simulate QR Detected"}</span>
              </button>
            </div>
            <div id={"statePermission"} hidden={true} className={"scanner-panel py-gutter-xl px-gutter-md flex flex-col items-center text-center gap-gutter-md"}>
              <span className={"w-16 h-16 rounded-full bg-light-purple-container text-light-purple flex items-center justify-center"}>
                <span className={"material-symbols-outlined text-[32px]"} aria-hidden={"true"}>{"photo_camera"}</span>
              </span>
              <div className={"flex flex-col gap-gutter-xs max-w-sm"}>
                <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"permTitle"}>{"Camera Permission Required"}</h2>
                <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"permDesc"}>{" Allow camera access to scan passenger QR tickets. "}</p>
              </div>
              <button id={"allowCameraBtn"} type={"button"} className={"w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-purple text-light-on-purple text-label-lg hover:bg-light-primary transition-colors shadow-sm"}>
                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"verified_user"}</span>
                <span data-i18n={"allowCameraBtn"}>{"Allow Camera Access"}</span>
              </button>
            </div>
            <div id={"stateDenied"} hidden={true} className={"scanner-panel py-gutter-xl px-gutter-md flex flex-col items-center text-center gap-gutter-md"}>
              <span className={"w-16 h-16 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center"}>
                <span className={"material-symbols-outlined text-[32px]"} aria-hidden={"true"}>{"no_photography"}</span>
              </span>
              <div className={"flex flex-col gap-gutter-xs max-w-sm"}>
                <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"deniedTitle"}>{"Camera Access Denied"}</h2>
                <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"deniedDesc"}>{" Camera access is blocked. Please enable camera permissions in your browser settings and try again. "}</p>
              </div>
              <button id={"tryAgainDeniedBtn"} type={"button"} className={"w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-purple transition-colors"}>
                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"refresh"}</span>
                <span data-i18n={"tryAgainBtn"}>{"Try Again"}</span>
              </button>
            </div>
            <div id={"stateError"} hidden={true} className={"scanner-panel py-gutter-xl px-gutter-md flex flex-col items-center text-center gap-gutter-md"}>
              <span className={"w-16 h-16 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center"}>
                <span className={"material-symbols-outlined text-[32px]"} aria-hidden={"true"}>{"videocam_off"}</span>
              </span>
              <div className={"flex flex-col gap-gutter-xs max-w-sm"}>
                <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"errorTitle"}>{"Camera Error"}</h2>
                <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"errorDesc"}>{" We couldn't start the camera. Please check your device and try again. "}</p>
              </div>
              <button id={"retryCameraBtn"} type={"button"} className={"w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-purple transition-colors"}>
                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"restart_alt"}</span>
                <span data-i18n={"retryCameraBtn"}>{"Retry Camera"}</span>
              </button>
            </div>
            <div id={"stateVerifying"} hidden={true} className={"scanner-panel py-gutter-xl px-gutter-md flex flex-col items-center text-center gap-gutter-md"}>
              <span className={"w-16 h-16 rounded-full bg-light-purple-container text-light-purple flex items-center justify-center"}>
                <span className={"material-symbols-outlined text-[32px] animate-spin"} aria-hidden={"true"}>{"progress_activity"}</span>
              </span>
              <div className={"flex flex-col gap-gutter-xs max-w-md"}>
                <h2 className={"font-title text-title-lg text-light-primary"} data-i18n={"verifyingTitle"}>{"Verifying Ticket..."}</h2>
                <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"verifyingDesc"}>{" QR codes carry booking & trip identifiers without sensitive personal data. The backend validates the ticket, selected trip, operator authorization, status, and validation period before marking it Used. "}</p>
              </div>
              <a href={"/operator/verification?state=valid"} className={"w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-purple text-light-on-purple text-label-lg hover:bg-light-primary transition-colors shadow-sm"}>
                <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"fact_check"}</span>
                <span data-i18n={"viewValidationResultBtn"}>{"View Validation Result"}</span>
              </a>
              <div className={"w-full pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"supportedOutcomesLabel"}>{"Preview validation outcomes on the Result page:"}</span>
                <div className={"flex flex-wrap items-center justify-center gap-1.5"}>
                  <a href={"/operator/verification?state=valid"} className={"px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container text-label-sm hover:opacity-85 transition-opacity"} data-i18n={"outValid"}>{"Valid ticket"}</a>
                  <a href={"/operator/verification?state=used"} className={"px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-label-sm hover:opacity-85 transition-opacity"} data-i18n={"outUsed"}>{"Already used"}</a>
                  <a href={"/operator/verification?state=invalid"} className={"px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm hover:opacity-85 transition-opacity"} data-i18n={"outInvalid"}>{"Invalid ticket"}</a>
                  <a href={"/operator/verification?state=expired"} className={"px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-label-sm hover:opacity-85 transition-opacity"} data-i18n={"outExpired"}>{"Expired ticket"}</a>
                  <a href={"/operator/verification?state=cancelled"} className={"px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm hover:opacity-85 transition-opacity"} data-i18n={"outCancelled"}>{"Cancelled ticket"}</a>
                  <a href={"/operator/verification?state=wrong-trip"} className={"px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container text-label-sm hover:opacity-85 transition-opacity"} data-i18n={"outWrongTrip"}>{"Wrong trip"}</a>
                  <a href={"/operator/verification?state=unauthorized"} className={"px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm hover:opacity-85 transition-opacity"} data-i18n={"outUnauthorized"}>{"Unauthorized operator"}</a>
                </div>
              </div>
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
