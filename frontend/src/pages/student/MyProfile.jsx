import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/MyProfile.js';
import PortalSidebar from '../../components/layout/PortalSidebar.jsx';
import asset0 from '../../assets/stitch/masar-logo.png';
import asset1 from '../../assets/stitch/my-profile-illustration.png';

// Visual structure converted from the team's approved Stitch export.
export default function MyProfile() {
  return <PageFrame init={init} title={"My Profile — MASAR"} section="student">
<div className={"min-h-screen flex bg-light-background"}>
  <PortalSidebar variant="student" />
  <div id={"top"} className={"flex-1 min-w-0 flex flex-col relative"}>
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
          <span className={"hidden lg:inline-block font-title text-title-md text-light-primary"} data-i18n={"topBarTitle"}>{"My Profile"}</span>
        </div>
        <div className={"flex items-center gap-1.5 sm:gap-gutter-sm"}>
          <button id={"langToggleBtn"} type={"button"} aria-label={"Switch language between English and Arabic"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-[40px] px-gutter-sm sm:px-gutter-md py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors duration-state-change ease-state-change"}>
            <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"translate"}</span>
            <span id={"langToggleLabel"} className={"text-label-lg"}>{"العربية"}</span>
          </button>
          <div className={"relative"}>
            <button id={"profileMenuBtn"} type={"button"} aria-expanded={"false"} aria-controls={"profileMenuDropdown"} className={"inline-flex items-center gap-gutter-xs min-h-[40px] ps-1.5 pe-3 py-1 rounded-full bg-light-purple-container border border-light-purple-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors"}>
              <span className={"w-7 h-7 rounded-full bg-light-surface text-light-purple flex items-center justify-center"}>
                <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"person"}</span>
              </span>
              <span id={"topBarStudentName"} className={"hidden sm:inline text-label-lg text-light-on-purple-container"} data-i18n={"studentNamePlaceholder"}>{"[Student Name]"}</span>
              <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"expand_more"}</span>
            </button>
            <div id={"profileMenuDropdown"} hidden={true} className={"absolute end-0 mt-2 w-48 bg-light-surface rounded-lg border border-light-outline-variant shadow-md py-gutter-xs z-40"}>
              <a href={"/student/profile"} className={"flex items-center gap-gutter-sm px-gutter-md py-gutter-sm text-body-md text-light-purple bg-light-purple-container/40"}>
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
          <a href={"/student/tickets"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navMyTickets"}>{"My Tickets"}</a>
          <a href={"/student/history"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-surface-variant"} data-i18n={"navBookingHistory"}>{"Booking History"}</a>
          <a href={"/student/profile"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-purple bg-light-purple-container/60"} data-i18n={"navMyProfile"}>{"My Profile"}</a>
          <a href={"/login"} className={"flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-error hover:bg-light-error-container"} data-i18n={"signOut"}>{"Sign Out"}</a>
        </nav>
      </div>
    </header>
    <main className={"relative flex-1 overflow-hidden"}>
      <div aria-hidden={"true"} className={"pointer-events-none select-none absolute inset-0 z-0"}>
        <img src={asset1} alt={""} className={"w-full h-full object-cover object-right rtl:scale-x-[-1] opacity-90"} />
        <div className={"absolute inset-0 bg-gradient-to-r from-light-background/95 via-light-background/75 to-light-background/35 rtl:bg-gradient-to-l"}></div>
      </div>
      <div className={"relative z-10 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl"}>
        <section className={"flex flex-col gap-gutter-xs max-w-2xl"}>
          <h1 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"pageTitle"}>{" My Profile "}</h1>
          <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty"} data-i18n={"pageSubtitle"}>{" Manage your personal information and keep your account details up to date. "}</p>
        </section>
        <div className={"w-full max-w-3xl flex flex-col gap-gutter-lg"}>
          <section aria-label={"Profile Overview"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col sm:flex-row sm:items-center gap-gutter-lg"}>
            <div className={"w-20 h-20 rounded-full bg-light-purple-container border-2 border-light-purple-border text-light-purple flex items-center justify-center shrink-0"}>
              <span className={"material-symbols-outlined text-[40px]"} aria-hidden={"true"}>{"person"}</span>
            </div>
            <div className={"flex flex-col gap-1 min-w-0"}>
              <div className={"flex flex-wrap items-center gap-gutter-sm"}>
                <h2 id={"overviewName"} className={"font-title text-title-lg text-light-primary"} data-i18n={"studentNamePlaceholder"}>{"[Student Name]"}</h2>
                <span className={"px-2.5 py-0.5 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"studentAccountLabel"}>{" Student Account "}</span>
              </div>
              <p id={"overviewEmail"} className={"text-body-md text-light-on-surface-variant"} data-i18n={"studentEmailPlaceholder"}>{"[Student Email]"}</p>
            </div>
          </section>
          <div id={"profileSavedBanner"} hidden={true} role={"status"} className={"rounded-lg bg-light-success-container border border-light-success/30 px-gutter-md py-gutter-sm flex items-center gap-gutter-sm text-light-on-success-container"}>
            <span className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"check_circle"}</span>
            <span className={"text-label-lg"} data-i18n={"savedMessage"}>{"Your profile information has been updated."}</span>
          </div>
          <section aria-labelledby={"personalInfoHeading"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-lg"}>
            <div className={"flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
              <h2 id={"personalInfoHeading"} className={"font-title text-title-lg text-light-primary"} data-i18n={"personalInfoHeading"}>{" Personal Information "}</h2>
              <button id={"editProfileBtn"} type={"button"} className={"inline-flex items-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border hover:bg-light-purple hover:text-light-on-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple text-label-lg transition-colors"}>
                <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"edit"}</span>
                <span data-i18n={"editProfileBtn"}>{"Edit Profile"}</span>
              </button>
            </div>
            <form id={"personalInfoForm"} className={"flex flex-col gap-gutter-md"}>
              <div className={"grid grid-cols-1 md:grid-cols-2 gap-gutter-md"}>
                <div className={"flex flex-col gap-1.5"}>
                  <label htmlFor={"fullNameInput"} className={"text-label-lg text-light-primary"} data-i18n={"fullNameLabel"}>{"Full Name"}</label>
                  <input id={"fullNameInput"} type={"text"} defaultValue={"[Student Name]"} disabled={true} className={"w-full min-h-11 px-gutter-md py-2 rounded-lg bg-light-surface-variant border border-light-outline-variant text-body-md text-light-on-surface disabled:opacity-90 focus:bg-light-surface focus:border-light-purple focus:ring-1 focus:ring-light-purple"} />
                </div>
                <div className={"flex flex-col gap-1.5"}>
                  <label htmlFor={"emailInput"} className={"text-label-lg text-light-primary"} data-i18n={"emailLabel"}>{"Email Address"}</label>
                  <input id={"emailInput"} type={"email"} defaultValue={"[Student Email]"} disabled={true} className={"w-full min-h-11 px-gutter-md py-2 rounded-lg bg-light-surface-variant border border-light-outline-variant text-body-md text-light-on-surface disabled:opacity-90 focus:bg-light-surface focus:border-light-purple focus:ring-1 focus:ring-light-purple"} />
                </div>
              </div>
              <div className={"flex flex-col gap-1.5"}>
                <label htmlFor={"universityInput"} className={"text-label-lg text-light-primary"} data-i18n={"universityLabel"}>{"University"}</label>
                <input id={"universityInput"} type={"text"} defaultValue={"[University Name]"} disabled={true} className={"w-full min-h-11 px-gutter-md py-2 rounded-lg bg-light-surface-variant border border-light-outline-variant text-body-md text-light-on-surface disabled:opacity-90 focus:bg-light-surface focus:border-light-purple focus:ring-1 focus:ring-light-purple"} />
              </div>
              <div id={"editActionsRow"} hidden={true} className={"flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/60"}>
                <button id={"cancelEditBtn"} type={"button"} className={"inline-flex items-center justify-center min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple text-label-lg transition-colors"} data-i18n={"cancelBtn"}>{" Cancel "}</button>
                <button id={"saveChangesBtn"} type={"submit"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-11 px-gutter-lg py-gutter-xs rounded-full bg-light-purple text-light-on-purple hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple text-label-lg transition-colors"}>
                  <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"save"}</span>
                  <span data-i18n={"saveChangesBtn"}>{"Save Changes"}</span>
                </button>
              </div>
            </form>
          </section>
          <section aria-labelledby={"accountInfoHeading"} className={"bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"}>
            <h2 id={"accountInfoHeading"} className={"font-title text-title-lg text-light-primary pb-gutter-sm border-b border-light-outline-variant"} data-i18n={"accountInfoHeading"}>{" Account Information "}</h2>
            <div className={"grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"}>
              <div className={"flex flex-col gap-0.5"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"accountTypeLabel"}>{"Account Type"}</span>
                <span className={"font-title text-title-md text-light-primary"} data-i18n={"accountTypeValue"}>{"Student"}</span>
              </div>
              <div className={"flex flex-col gap-0.5"}>
                <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"universityLabel"}>{"University"}</span>
                <span id={"accountUniversityValue"} className={"font-title text-title-md text-light-primary"} data-i18n={"universityPlaceholder"}>{"[University Name]"}</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
    <footer className={"border-t border-light-outline-variant bg-light-surface mt-auto relative z-20"}>
      <div className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-label-sm text-light-on-surface-variant"}>
        <span data-i18n={"footerCopy"}>{"© 2026 MASAR. University Bus Ticket Booking & Management."}</span>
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
