import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/PrivacyTerms.js';

import asset0 from '../../assets/stitch/masar-logo.png';

// Visual structure converted from the team's approved Stitch export.
export default function PrivacyTerms() {
  return <PageFrame init={init} title={"Privacy Policy & Terms of Use — MASAR"} section="public">
<div className={"min-h-screen flex flex-col bg-light-background"}>
  <header className={"sticky top-0 z-30 w-full bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant"}>
    <div className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-sm flex items-center justify-between gap-gutter-md"}>
      <a href={"/"} className={"inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple rounded-lg py-1"}>
        <img src={asset0} alt={"MASAR Logo"} className={"w-10 h-10 object-contain rounded-md bg-light-surface-variant p-1"} />
        <div className={"flex flex-col"}>
          <span className={"font-title text-title-lg text-light-primary leading-none tracking-wider"} data-i18n={"brandName"}>{"MASAR"}</span>
          <span className={"font-label text-label-sm text-light-secondary"} data-i18n={"brandTagline"}>{"University Bus Portal"}</span>
        </div>
      </a>
      <nav aria-label={"Primary Navigation"} className={"hidden lg:flex items-center gap-gutter-lg"}>
        <a href={"/"} className={"text-label-lg text-light-on-surface-variant hover:text-light-purple transition-colors duration-state-change"} data-i18n={"navHome"}>{"Home"}</a>
        <a href={"/#how-it-works"} className={"text-label-lg text-light-on-surface-variant hover:text-light-purple transition-colors duration-state-change"} data-i18n={"navHowItWorks"}>{"How It Works"}</a>
        <a href={"/#faq"} className={"text-label-lg text-light-on-surface-variant hover:text-light-purple transition-colors duration-state-change"} data-i18n={"navFaq"}>{"FAQ"}</a>
        <a href={"/about#about-us"} className={"text-label-lg text-light-on-surface-variant hover:text-light-purple transition-colors duration-state-change"} data-i18n={"navAbout"}>{"About Us"}</a>
        <a href={"/about#contact-us"} className={"text-label-lg text-light-on-surface-variant hover:text-light-purple transition-colors duration-state-change"} data-i18n={"navContact"}>{"Contact Us"}</a>
      </nav>
      <div className={"flex items-center gap-gutter-sm"}>
        <button id={"langToggleBtn"} type={"button"} aria-label={"Switch language between English and Arabic"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-[40px] px-gutter-md py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors duration-state-change ease-state-change"}>
          <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"translate"}</span>
          <span id={"langToggleLabel"} className={"text-label-lg"}>{"العربية"}</span>
        </button>
        <a href={"/login"} className={"hidden sm:inline-flex items-center justify-center min-h-[40px] px-gutter-md py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-secondary hover:bg-light-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change"}>
          <span className={"text-label-lg"} data-i18n={"navSignIn"}>{"Sign In"}</span>
        </a>
        <a href={"/signup"} className={"hidden sm:inline-flex items-center justify-center min-h-[40px] px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors duration-state-change"}>
          <span className={"text-label-lg"} data-i18n={"navSignUp"}>{"Sign Up"}</span>
        </a>
        <button id={"mobileMenuBtn"} type={"button"} aria-expanded={"false"} aria-controls={"mobileNavDrawer"} aria-label={"Toggle navigation menu"} className={"lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant text-light-primary hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"}>
          <span id={"mobileMenuIcon"} className={"material-symbols-outlined text-[22px]"} aria-hidden={"true"}>{"menu"}</span>
        </button>
      </div>
    </div>
    <div id={"mobileNavDrawer"} hidden={true} className={"lg:hidden border-t border-light-outline-variant bg-light-surface px-gutter-md py-gutter-md"}>
      <nav aria-label={"Mobile Navigation"} className={"flex flex-col gap-gutter-sm"}>
        <a href={"/"} className={"px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-primary hover:bg-light-purple-container"} data-i18n={"navHome"}>{"Home"}</a>
        <a href={"/#how-it-works"} className={"px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-purple-container"} data-i18n={"navHowItWorks"}>{"How It Works"}</a>
        <a href={"/#faq"} className={"px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-purple-container"} data-i18n={"navFaq"}>{"FAQ"}</a>
        <a href={"/about#about-us"} className={"px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-purple-container"} data-i18n={"navAbout"}>{"About Us"}</a>
        <a href={"/about#contact-us"} className={"px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-purple-container"} data-i18n={"navContact"}>{"Contact Us"}</a>
        <div className={"grid grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant sm:hidden"}>
          <a href={"/login"} className={"inline-flex items-center justify-center min-h-10 px-gutter-md rounded-full border border-light-outline-variant text-label-lg text-light-primary"} data-i18n={"navSignIn"}>{"Sign In"}</a>
          <a href={"/signup"} className={"inline-flex items-center justify-center min-h-10 px-gutter-md rounded-full bg-light-primary text-label-lg text-light-on-primary"} data-i18n={"navSignUp"}>{"Sign Up"}</a>
        </div>
      </nav>
    </div>
  </header>
  <section className={"w-full bg-light-surface border-b border-light-outline-variant"}>
    <div className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl md:py-section flex flex-col gap-gutter-md"}>
      <div className={"flex flex-wrap items-center justify-between gap-gutter-sm"}>
        <a href={"/"} className={"inline-flex items-center gap-gutter-xs text-label-lg text-light-secondary hover:text-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple rounded-md transition-colors"}>
          <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_back"}</span>
          <span data-i18n={"backToHome"}>{"Back to Home"}</span>
        </a>
        <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"docStatusBadge"}>{" Platform Policies & Student Guidelines "}</span>
      </div>
      <div className={"flex flex-col gap-gutter-sm max-w-3xl"}>
        <h1 className={"font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance"} data-i18n={"pageTitle"}>{" Privacy Policy & Terms of Use "}</h1>
        <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty"} data-i18n={"pageIntro"}>{" Protecting student information and maintaining clear, fair rules for university bus booking are central to MASAR. Please review both policies below before creating an account or booking a trip. "}</p>
      </div>
      <div className={"flex flex-wrap items-center gap-gutter-sm pt-gutter-xs"} role={"navigation"} aria-label={"Document Sections"}>
        <a href={"#privacy-policy"} className={"inline-flex items-center gap-gutter-xs min-h-10 px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors"}>
          <span className={"material-symbols-outlined text-[18px]"} aria-hidden={"true"}>{"verified_user"}</span>
          <span className={"text-label-lg"} data-i18n={"jumpPrivacy"}>{"Privacy Policy"}</span>
        </a>
        <a href={"#terms-of-use"} className={"inline-flex items-center gap-gutter-xs min-h-10 px-gutter-md py-gutter-xs rounded-full bg-light-surface text-light-primary border border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple transition-colors"}>
          <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"gavel"}</span>
          <span className={"text-label-lg"} data-i18n={"jumpTerms"}>{"Terms of Use"}</span>
        </a>
      </div>
    </div>
  </section>
  <main className={"flex-1 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl md:py-section"}>
    <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"}>
      <aside className={"lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-md"}>
        <nav aria-label={"Table of Contents"} className={"bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"}>
          <div className={"flex items-center gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant"}>
            <div className={"w-8 h-8 rounded-md bg-light-purple-container flex items-center justify-center"}>
              <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"toc"}</span>
            </div>
            <h2 className={"font-title text-title-md text-light-primary"} data-i18n={"tocTitle"}>{"Table of Contents"}</h2>
          </div>
          <div className={"flex flex-col gap-gutter-xs"}>
            <a href={"#privacy-policy"} className={"text-label-lg text-light-primary hover:text-light-purple transition-colors"} data-i18n={"tocPrivacyHeading"}>{" A. Privacy Policy "}</a>
            <ul className={"flex flex-col gap-gutter-xs ps-gutter-sm border-s-2 border-light-purple-border text-body-md text-light-on-surface-variant"}>
              <li>
                <a href={"#pp-1"} className={"hover:text-light-purple transition-colors"} data-i18n={"pp1Title"}>{"1. Introduction"}</a>
              </li>
              <li>
                <a href={"#pp-2"} className={"hover:text-light-purple transition-colors"} data-i18n={"pp2Title"}>{"2. Information We Collect"}</a>
              </li>
              <li>
                <a href={"#pp-3"} className={"hover:text-light-purple transition-colors"} data-i18n={"pp3Title"}>{"3. How We Use Your Information"}</a>
              </li>
              <li>
                <a href={"#pp-4"} className={"hover:text-light-purple transition-colors"} data-i18n={"pp4Title"}>{"4. Data Storage and Security"}</a>
              </li>
              <li>
                <a href={"#pp-5"} className={"hover:text-light-purple transition-colors"} data-i18n={"pp5Title"}>{"5. Data Retention"}</a>
              </li>
              <li>
                <a href={"#pp-6"} className={"hover:text-light-purple transition-colors"} data-i18n={"pp6Title"}>{"6. Who Can Access Your Information"}</a>
              </li>
              <li>
                <a href={"#pp-7"} className={"hover:text-light-purple transition-colors"} data-i18n={"pp7Title"}>{"7. Mock Payment Information"}</a>
              </li>
              <li>
                <a href={"#pp-8"} className={"hover:text-light-purple transition-colors"} data-i18n={"pp8Title"}>{"8. Digital Tickets and QR Codes"}</a>
              </li>
              <li>
                <a href={"#pp-9"} className={"hover:text-light-purple transition-colors"} data-i18n={"pp9Title"}>{"9. Student Rights"}</a>
              </li>
              <li>
                <a href={"#pp-10"} className={"hover:text-light-purple transition-colors"} data-i18n={"pp10Title"}>{"10. Contact Information"}</a>
              </li>
            </ul>
          </div>
          <div className={"flex flex-col gap-gutter-xs pt-gutter-xs"}>
            <a href={"#terms-of-use"} className={"text-label-lg text-light-primary hover:text-light-purple transition-colors"} data-i18n={"tocTermsHeading"}>{" B. Terms of Use "}</a>
            <ul className={"flex flex-col gap-gutter-xs ps-gutter-sm border-s-2 border-light-outline-variant text-body-md text-light-on-surface-variant"}>
              <li>
                <a href={"#tu-1"} className={"hover:text-light-purple transition-colors"} data-i18n={"tu1Title"}>{"1. Acceptance of Terms"}</a>
              </li>
              <li>
                <a href={"#tu-2"} className={"hover:text-light-purple transition-colors"} data-i18n={"tu2Title"}>{"2. Student Accounts"}</a>
              </li>
              <li>
                <a href={"#tu-3"} className={"hover:text-light-purple transition-colors"} data-i18n={"tu3Title"}>{"3. Booking & Trip Information"}</a>
              </li>
              <li>
                <a href={"#tu-4"} className={"hover:text-light-purple transition-colors"} data-i18n={"tu4Title"}>{"4. Mock Payment"}</a>
              </li>
              <li>
                <a href={"#tu-5"} className={"hover:text-light-purple transition-colors"} data-i18n={"tu5Title"}>{"5. Digital Tickets & QR Codes"}</a>
              </li>
              <li>
                <a href={"#tu-6"} className={"hover:text-light-purple transition-colors"} data-i18n={"tu6Title"}>{"6. QR Ticket Verification & Reuse"}</a>
              </li>
              <li>
                <a href={"#tu-7"} className={"hover:text-light-purple transition-colors"} data-i18n={"tu7Title"}>{"7. Booking Cancellation & Modification"}</a>
              </li>
              <li>
                <a href={"#tu-8"} className={"hover:text-light-purple transition-colors"} data-i18n={"tu8Title"}>{"8. Acceptable Platform Use"}</a>
              </li>
              <li>
                <a href={"#tu-9"} className={"hover:text-light-purple transition-colors"} data-i18n={"tu9Title"}>{"9. Account Suspension"}</a>
              </li>
              <li>
                <a href={"#tu-10"} className={"hover:text-light-purple transition-colors"} data-i18n={"tu10Title"}>{"10. Changes to Terms"}</a>
              </li>
              <li>
                <a href={"#tu-11"} className={"hover:text-light-purple transition-colors"} data-i18n={"tu11Title"}>{"11. Contact Information"}</a>
              </li>
            </ul>
          </div>
          <div className={"pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-xs"}>
            <p className={"text-label-sm text-light-on-surface-variant"} data-i18n={"tocReturnNote"}>{" Reviewing policies before registering? "}</p>
            <a href={"/signup"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-10 px-gutter-md rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border hover:bg-light-purple hover:text-light-on-purple transition-colors text-label-lg"}>
              <span data-i18n={"returnSignUp"}>{"Return to Student Sign Up"}</span>
              <span className={"material-symbols-outlined text-[16px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
            </a>
          </div>
        </nav>
      </aside>
      <div className={"lg:col-span-8 flex flex-col gap-gutter-xl"}>
        <article id={"privacy-policy"} className={"bg-light-surface rounded-xl border border-light-purple-border p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg scroll-mt-24"}>
          <header className={"flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant"}>
            <div className={"flex items-center gap-gutter-md"}>
              <div className={"w-12 h-12 rounded-lg bg-light-purple-container border border-light-purple-border flex items-center justify-center shrink-0"}>
                <span className={"material-symbols-outlined text-[24px] text-light-purple"} aria-hidden={"true"}>{"verified_user"}</span>
              </div>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-purple uppercase tracking-wider"} data-i18n={"sectionALabel"}>{"Section A"}</span>
                <h2 className={"font-headline text-headline-md md:text-headline-lg text-light-primary"} data-i18n={"privacyTitle"}>{"Privacy Policy"}</h2>
              </div>
            </div>
            <span className={"px-3 py-1 rounded-full bg-light-surface-variant text-light-on-surface-variant text-label-sm"} data-i18n={"lastUpdatedLabel"}>{"Effective Date: [Placeholder Date]"}</span>
          </header>
          <section id={"pp-1"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"pp1Title"}>{"1. Introduction"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"pp1Body"}>{" At MASAR, we value your privacy and are committed to protecting your personal information. This policy explains what information we collect, how we use and protect it, and how you can exercise your rights. "}</p>
          </section>
          <section id={"pp-2"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"pp2Title"}>{"2. Information We Collect"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"pp2Body"}>{" MASAR collects the following information to operate university bus bookings and digital ticketing: "}</p>
            <ul className={"list-disc ps-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface-variant"}>
              <li data-i18n={"pp2Item1"}>{"Student full name and student number."}</li>
              <li data-i18n={"pp2Item2"}>{"Email address."}</li>
              <li data-i18n={"pp2Item3"}>{"University."}</li>
              <li data-i18n={"pp2Item4"}>{"Selected route and outbound/return travel times."}</li>
              <li data-i18n={"pp2Item5"}>{"Booking information."}</li>
              <li data-i18n={"pp2Item6"}>{"Bus and trip information."}</li>
              <li data-i18n={"pp2Item7"}>{"Digital ticket information."}</li>
              <li data-i18n={"pp2Item8"}>{"Payment and booking status."}</li>
            </ul>
          </section>
          <section id={"pp-3"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"pp3Title"}>{"3. How We Use Your Information"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"pp3Body"}>{" We use your information strictly to deliver and support MASAR university bus services, including: "}</p>
            <ul className={"list-disc ps-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface-variant"}>
              <li data-i18n={"pp3Item1"}>{"Creating and managing student accounts."}</li>
              <li data-i18n={"pp3Item2"}>{"Processing and managing bus trip bookings."}</li>
              <li data-i18n={"pp3Item3"}>{"Issuing digital tickets and QR codes."}</li>
              <li data-i18n={"pp3Item4"}>{"Verifying boarding by authorized bus operators."}</li>
              <li data-i18n={"pp3Item5"}>{"Sending booking and trip notifications."}</li>
              <li data-i18n={"pp3Item6"}>{"Supporting platform operations and administration."}</li>
              <li data-i18n={"pp3Item7"}>{"Resolving technical or booking-related issues."}</li>
            </ul>
          </section>
          <section id={"pp-4"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"pp4Title"}>{"4. Data Storage and Security"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"pp4Body"}>{" Your information is stored in the MASAR database and protected with appropriate security measures, including password hashing rather than storing plain text passwords, along with regular system backups. "}</p>
          </section>
          <section id={"pp-5"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"pp5Title"}>{"5. Data Retention"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"pp5Body"}>{" Student account, booking, and ticket records are intended to be retained permanently within the platform, protected by regular backups and security measures. "}</p>
          </section>
          <section id={"pp-6"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"pp6Title"}>{"6. Who Can Access Your Information"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"pp6Body"}>{" Access to your information is role-based and limited to what is needed for each role: "}</p>
            <ul className={"list-disc ps-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface-variant"}>
              <li data-i18n={"pp6Item1"}>{"Students: Can access and view their own account, bookings, and digital tickets."}</li>
              <li data-i18n={"pp6Item2"}>{"Authorized Bus Operators: Can view passenger lists and verify digital QR tickets for trips assigned to them."}</li>
              <li data-i18n={"pp6Item3"}>{"Authorized Administrators: Can access platform records to manage schedules, operations, and student support."}</li>
            </ul>
          </section>
          <section id={"pp-7"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"pp7Title"}>{"7. Mock Payment Information"}</h3>
            <div className={"p-gutter-md rounded-lg bg-light-surface-variant border border-light-outline-variant"}>
              <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"pp7Body"}>{" During the first-month MVP trial, MASAR uses mock payment processing. No real money is collected, and no real bank card or banking details are requested or stored. Payment and booking statuses are recorded solely for testing and operational purposes. "}</p>
            </div>
          </section>
          <section id={"pp-8"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"pp8Title"}>{"8. Digital Tickets and QR Codes"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"pp8Body"}>{" A separate digital ticket and QR code are issued for each outbound and return trip. An authorized bus operator scans the QR code at boarding to verify the ticket and trip. Once successfully scanned, the ticket is marked as Used and cannot be scanned or used again. "}</p>
          </section>
          <section id={"pp-9"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"pp9Title"}>{"9. Student Rights"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"pp9Body"}>{" As a MASAR student user, you have the right to: "}</p>
            <ul className={"list-disc ps-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface-variant"}>
              <li data-i18n={"pp9Item1"}>{"View your personal and booking information in your account."}</li>
              <li data-i18n={"pp9Item2"}>{"Request correction of any inaccurate personal information."}</li>
              <li data-i18n={"pp9Item3"}>{"Contact MASAR with questions or concerns regarding your data."}</li>
            </ul>
          </section>
          <section id={"pp-10"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"pp10Title"}>{"10. Contact Information"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"pp10Body"}>{" For any questions about this Privacy Policy or your personal information, please reach out to Official MASAR Contact Email: [To be provided]. "}</p>
          </section>
        </article>
        <article id={"terms-of-use"} className={"bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg scroll-mt-24"}>
          <header className={"flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant"}>
            <div className={"flex items-center gap-gutter-md"}>
              <div className={"w-12 h-12 rounded-lg bg-light-primary-container border border-light-outline-variant flex items-center justify-center shrink-0"}>
                <span className={"material-symbols-outlined text-[24px] text-light-secondary"} aria-hidden={"true"}>{"gavel"}</span>
              </div>
              <div className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-sm text-light-secondary uppercase tracking-wider"} data-i18n={"sectionBLabel"}>{"Section B"}</span>
                <h2 className={"font-headline text-headline-md md:text-headline-lg text-light-primary"} data-i18n={"termsTitle"}>{"Terms of Use"}</h2>
              </div>
            </div>
            <span className={"px-3 py-1 rounded-full bg-light-surface-variant text-light-on-surface-variant text-label-sm"} data-i18n={"lastUpdatedLabel"}>{"Effective Date: [Placeholder Date]"}</span>
          </header>
          <section id={"tu-1"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"tu1Title"}>{"1. Acceptance of Terms"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"tu1Body"}>{" By creating a MASAR account or using the platform to browse university bus trips and book tickets, you agree to comply with these Terms of Use and the accompanying Privacy Policy. "}</p>
          </section>
          <section id={"tu-2"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"tu2Title"}>{"2. Student Accounts"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"tu2Body"}>{" Students must provide accurate registration information and keep their login credentials confidential. Account passwords are securely stored using hashing, not as plain text. You are responsible for all booking activity conducted under your account. "}</p>
          </section>
          <section id={"tu-3"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"tu3Title"}>{"3. Booking & Trip Information"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"tu3Body"}>{" Students can browse available university bus trips and book tickets through MASAR. All booking and trip information must be accurate and directly associated with the selected journey. "}</p>
          </section>
          <section id={"tu-4"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"tu4Title"}>{"4. Mock Payment"}</h3>
            <div className={"p-gutter-md rounded-lg bg-light-surface-variant border border-light-outline-variant"}>
              <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"tu4Body"}>{" During the first month of the MVP trial, MASAR uses Mock Payment only. No real money is collected, and no actual bank card or banking details are requested or stored. The system records payment and booking statuses for testing and operational purposes. "}</p>
            </div>
          </section>
          <section id={"tu-5"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"tu5Title"}>{"5. Digital Tickets & QR Codes"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"tu5Body"}>{" Each outbound and return journey has its own separate digital ticket and unique QR code. Students must present and use the correct digital ticket for the corresponding journey. "}</p>
          </section>
          <section id={"tu-6"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"tu6Title"}>{"6. QR Ticket Verification & Reuse"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"tu6Body"}>{" An authorized bus operator scans the QR code at boarding to verify the ticket and trip information. QR tickets are valid for one successful boarding verification only. Once a ticket is successfully scanned and marked as Used, it cannot be scanned or used again. "}</p>
          </section>
          <section id={"tu-7"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"tu7Title"}>{"7. Booking Cancellation & Modification"}</h3>
            <div className={"p-gutter-md rounded-lg bg-light-purple-container/60 border border-light-purple-border"}>
              <p className={"text-body-md text-light-on-surface text-pretty"} data-i18n={"tu7Body"}>{" Students may cancel or modify a booking within 30 minutes of placing it, provided that the cancellation or modification takes place before the scheduled trip time. "}</p>
            </div>
          </section>
          <section id={"tu-8"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"tu8Title"}>{"8. Acceptable Platform Use"}</h3>
            <ul className={"list-disc ps-gutter-lg flex flex-col gap-gutter-xs text-body-md text-light-on-surface-variant"}>
              <li data-i18n={"tu8Item1"}>{"Use MASAR solely for legitimate university bus trip browsing, booking, and digital ticket management."}</li>
              <li data-i18n={"tu8Item2"}>{"Do not misuse the platform, attempt to manipulate bookings, or attempt to tamper with or reuse digital tickets or QR codes."}</li>
              <li data-i18n={"tu8Item3"}>{"Do not interfere with or disrupt MASAR platform operations."}</li>
            </ul>
          </section>
          <section id={"tu-9"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"tu9Title"}>{"9. Account Suspension"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"tu9Body"}>{" MASAR reserves the right to temporarily suspend accounts in cases of misuse, violation of these Terms of Use, or unauthorized system activity. "}</p>
          </section>
          <section id={"tu-10"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"tu10Title"}>{"10. Changes to Terms"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"tu10Body"}>{" These Terms of Use may be updated periodically to reflect operational or policy changes. Updated terms will be posted on this page with a revised effective date. "}</p>
          </section>
          <section id={"tu-11"} className={"flex flex-col gap-gutter-xs scroll-mt-24"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"tu11Title"}>{"11. Contact Information"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"tu11Body"}>{" If you have questions about these Terms of Use, please reach out to Official MASAR Contact Email: [To be provided]. "}</p>
          </section>
        </article>
        <div className={"flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm"}>
          <a href={"/"} className={"inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-lg py-gutter-sm rounded-full bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-purple hover:bg-light-purple-container transition-colors"}>
            <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_back"}</span>
            <span className={"text-label-lg"} data-i18n={"backToHome"}>{"Back to Home"}</span>
          </a>
          <a href={"/signup"} className={"inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple transition-colors"}>
            <span className={"text-label-lg"} data-i18n={"returnSignUp"}>{"Return to Student Sign Up"}</span>
            <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
          </a>
        </div>
      </div>
    </div>
  </main>
  <footer id={"footer-contact"} className={"w-full bg-light-primary text-light-on-primary border-t-4 border-light-purple"}>
    <div className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-section"}>
      <div className={"grid grid-cols-1 md:grid-cols-12 gap-gutter-xl"}>
        <div className={"md:col-span-5 flex flex-col gap-gutter-md"}>
          <a href={"/"} className={"inline-flex items-center gap-gutter-sm self-start"}>
            <img src={asset0} alt={"MASAR Logo"} className={"w-10 h-10 object-contain rounded-md bg-light-surface p-1"} />
            <div className={"flex flex-col"}>
              <span className={"font-title text-title-lg text-light-on-primary leading-none tracking-wider"} data-i18n={"brandName"}>{"MASAR"}</span>
              <span className={"font-label text-label-sm text-dark-primary"} data-i18n={"brandTagline"}>{"University Bus Portal"}</span>
            </div>
          </a>
          <p className={"text-body-md text-dark-outline max-w-sm text-pretty"} data-i18n={"footerDesc"}>{" A dedicated university bus ticket booking and management web platform helping students explore schedules, reserve seats, and travel with digital QR tickets. "}</p>
        </div>
        <div className={"md:col-span-3 flex flex-col gap-gutter-sm"}>
          <h3 className={"text-label-lg text-light-on-primary"} data-i18n={"footerNavTitle"}>{"Navigation"}</h3>
          <ul className={"flex flex-col gap-gutter-xs"}>
            <li>
              <a href={"/"} className={"text-body-md text-dark-outline hover:text-light-on-primary transition-colors"} data-i18n={"navHome"}>{"Home"}</a>
            </li>
            <li>
              <a href={"/#how-it-works"} className={"text-body-md text-dark-outline hover:text-light-on-primary transition-colors"} data-i18n={"navHowItWorks"}>{"How It Works"}</a>
            </li>
            <li>
              <a href={"/#faq"} className={"text-body-md text-dark-outline hover:text-light-on-primary transition-colors"} data-i18n={"navFaq"}>{"FAQ"}</a>
            </li>
            <li>
              <a href={"/login"} className={"text-body-md text-dark-outline hover:text-light-on-primary transition-colors"} data-i18n={"navSignIn"}>{"Sign In"}</a>
            </li>
            <li>
              <a href={"/signup"} className={"text-body-md text-dark-outline hover:text-light-on-primary transition-colors"} data-i18n={"navSignUp"}>{"Sign Up"}</a>
            </li>
          </ul>
        </div>
        <div className={"md:col-span-4 flex flex-col gap-gutter-sm"}>
          <h3 className={"text-label-lg text-light-on-primary"} data-i18n={"footerInfoTitle"}>{"Information & Legal"}</h3>
          <ul className={"flex flex-col gap-gutter-xs"}>
            <li>
              <a href={"/about#about-us"} className={"text-body-md text-dark-outline hover:text-light-on-primary transition-colors"} data-i18n={"navAbout"}>{"About Us"}</a>
            </li>
            <li>
              <a href={"/about#contact-us"} className={"text-body-md text-dark-outline hover:text-light-on-primary transition-colors"} data-i18n={"navContact"}>{"Contact Us"}</a>
            </li>
            <li>
              <a href={"#privacy-policy"} className={"text-body-md text-dark-outline hover:text-light-on-primary transition-colors"} data-i18n={"jumpPrivacy"}>{"Privacy Policy"}</a>
            </li>
            <li>
              <a href={"#terms-of-use"} className={"text-body-md text-dark-outline hover:text-light-on-primary transition-colors"} data-i18n={"jumpTerms"}>{"Terms of Use"}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className={"mt-gutter-xl pt-gutter-lg border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm"}>
        <span className={"text-label-sm text-dark-outline"} data-i18n={"footerCopy"}>{"© 2026 MASAR. University Bus Ticket Booking & Management."}</span>
        <span className={"text-label-sm text-dark-primary"} data-i18n={"footerContactPlaceholder"}>{"[Official Support Contact Placeholder]"}</span>
      </div>
    </div>
  </footer>
</div>
  </PageFrame>;
}



