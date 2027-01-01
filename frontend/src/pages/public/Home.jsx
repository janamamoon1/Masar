import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/Home.js';

import asset0 from '../../assets/stitch/masar-logo.png';
import asset1 from '../../assets/stitch/public-home-illustration.png';

// Visual structure converted from the team's approved Stitch export.
export default function Home() {
  return <PageFrame init={init} title={"MASAR — University Bus Ticket Booking & Management"} section="public">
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
        <a href={"/"} className={"text-label-lg text-light-primary hover:text-light-purple transition-colors duration-state-change"} data-i18n={"navHome"}>{"Home"}</a>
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
  <main className={"flex-1"}>
    <section className={"relative overflow-hidden border-b border-light-outline-variant"}>
      <div className={"absolute inset-0 z-0 pointer-events-none select-none"} aria-hidden={"true"}>
        <img src={asset1} alt={""} className={"w-full h-full object-cover object-center"} />
        <div className={"absolute inset-0 bg-gradient-to-r from-light-background/95 via-light-background/75 to-light-background/15 rtl:bg-gradient-to-l"}></div>
        <div className={"absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-light-background/80 to-transparent"}></div>
      </div>
      <div className={"relative z-10 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-section md:py-20"}>
        <div className={"max-w-2xl flex flex-col gap-gutter-lg"}>
          <div className={"inline-flex items-center self-start gap-gutter-sm px-3.5 py-1.5 rounded-full bg-light-purple-container border border-light-purple-border text-light-on-purple-container shadow-sm"}>
            <span className={"material-symbols-outlined text-[16px] text-light-purple"} aria-hidden={"true"}>{"directions_bus"}</span>
            <span className={"text-label-sm"} data-i18n={"heroBadge"}>{"University Bus Ticket Booking"}</span>
          </div>
          <div className={"flex flex-col gap-gutter-md"}>
            <h1 className={"font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance"} data-i18n={"heroTitle"}>{" Your University Journey Starts with MASAR "}</h1>
            <p className={"text-body-md md:text-body-lg text-light-on-surface text-pretty max-w-prose"} data-i18n={"heroSubtitle"}>{" Discover a simpler way to arrange your university transportation. Explore available bus trips, book your seat, and manage your tickets in one place. "}</p>
          </div>
          <div className={"flex flex-wrap items-center gap-gutter-md pt-gutter-xs"}>
            <a href={"/signup"} className={"inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple focus-visible:ring-offset-2 transition-colors duration-state-change shadow-sm"}>
              <span className={"text-label-lg"} data-i18n={"heroCtaPrimary"}>{"Get Started"}</span>
              <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
            </a>
            <a href={"#how-it-works"} className={"inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-xl py-gutter-sm rounded-full bg-light-surface/95 text-light-primary border border-light-purple hover:bg-light-purple-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple focus-visible:ring-offset-2 transition-colors duration-state-change shadow-sm"}>
              <span className={"material-symbols-outlined text-[18px] text-light-purple"} aria-hidden={"true"}>{"route"}</span>
              <span className={"text-label-lg"} data-i18n={"heroCtaSecondary"}>{"How It Works"}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
    <section id={"about-us"} className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-section md:py-16"}>
      <div className={"flex flex-col items-center text-center gap-gutter-sm mb-gutter-xl"}>
        <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"whyBadge"}>{" Platform Highlights "}</span>
        <h2 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"whyTitle"}>{" Why Choose MASAR? "}</h2>
        <p className={"text-body-md md:text-body-lg text-light-on-surface-variant max-w-2xl text-pretty"} data-i18n={"whySubtitle"}>{" Built specifically for university students to make daily campus bus travel organized, predictable, and easy to manage. "}</p>
      </div>
      <div className={"grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"}>
        <article className={"h-full bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-md"}>
          <div className={"w-12 h-12 rounded-lg bg-light-primary-container flex items-center justify-center"}>
            <span className={"material-symbols-outlined text-[24px] text-light-secondary"} aria-hidden={"true"}>{"confirmation_number"}</span>
          </div>
          <div className={"flex flex-col gap-gutter-xs"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"feature1Title"}>{"Easy Bus Booking"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"feature1Desc"}>{" Browse available university bus trips and reserve your seat in just a few simple steps from any device. "}</p>
          </div>
        </article>
        <article className={"h-full bg-light-surface rounded-xl border border-light-purple-border p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-md"}>
          <div className={"w-12 h-12 rounded-lg bg-light-purple-container flex items-center justify-center"}>
            <span className={"material-symbols-outlined text-[24px] text-light-purple"} aria-hidden={"true"}>{"schedule"}</span>
          </div>
          <div className={"flex flex-col gap-gutter-xs"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"feature2Title"}>{"Organized Trip Schedules"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"feature2Desc"}>{" View clear departure times, campus pickup points, and route details so you can plan your classes with confidence. "}</p>
          </div>
        </article>
        <article className={"h-full bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-md"}>
          <div className={"w-12 h-12 rounded-lg bg-light-primary-container flex items-center justify-center"}>
            <span className={"material-symbols-outlined text-[24px] text-light-secondary"} aria-hidden={"true"}>{"qr_code_2"}</span>
          </div>
          <div className={"flex flex-col gap-gutter-xs"}>
            <h3 className={"font-title text-title-lg text-light-primary"} data-i18n={"feature3Title"}>{"Digital QR Tickets"}</h3>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"feature3Desc"}>{" Access your confirmed bus tickets instantly as digital QR codes ready to scan when boarding. "}</p>
          </div>
        </article>
      </div>
    </section>
    <section id={"how-it-works"} className={"w-full bg-light-surface border-y border-light-outline-variant py-section md:py-16"}>
      <div className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl"}>
        <div className={"flex flex-col items-center text-center gap-gutter-sm mb-gutter-xl"}>
          <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"howBadge"}>{" Simple 4-Step Process "}</span>
          <h2 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"howTitle"}>{" How It Works "}</h2>
          <p className={"text-body-md md:text-body-lg text-light-on-surface-variant max-w-2xl text-pretty"} data-i18n={"howSubtitle"}>{" From finding your route to boarding your university bus, every step is designed to be quick and clear. "}</p>
        </div>
        <div className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch"}>
          <div className={"h-full bg-light-background rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"}>
            <div className={"flex items-center justify-between gap-gutter-sm"}>
              <span className={"px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm"} data-i18n={"step1Tag"}>{"Step 1"}</span>
              <div className={"w-10 h-10 rounded-lg bg-light-surface border border-light-outline-variant flex items-center justify-center"}>
                <span className={"material-symbols-outlined text-[20px] text-light-secondary"} aria-hidden={"true"}>{"search"}</span>
              </div>
            </div>
            <div className={"flex flex-col gap-gutter-xs"}>
              <h3 className={"font-title text-title-md text-light-primary"} data-i18n={"step1Title"}>{"Explore Available Trips"}</h3>
              <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"step1Desc"}>{" Browse scheduled university bus routes, departure times, and available seats. "}</p>
            </div>
          </div>
          <div className={"h-full bg-light-background rounded-xl border border-light-purple-border p-gutter-lg flex flex-col gap-gutter-md"}>
            <div className={"flex items-center justify-between gap-gutter-sm"}>
              <span className={"px-2.5 py-1 rounded-full bg-light-purple-container text-light-on-purple-container text-label-sm"} data-i18n={"step2Tag"}>{"Step 2"}</span>
              <div className={"w-10 h-10 rounded-lg bg-light-surface border border-light-purple-border flex items-center justify-center"}>
                <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"event_seat"}</span>
              </div>
            </div>
            <div className={"flex flex-col gap-gutter-xs"}>
              <h3 className={"font-title text-title-md text-light-primary"} data-i18n={"step2Title"}>{"Book Your Seat"}</h3>
              <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"step2Desc"}>{" Select the trip that fits your university schedule and reserve your seat. "}</p>
            </div>
          </div>
          <div className={"h-full bg-light-background rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"}>
            <div className={"flex items-center justify-between gap-gutter-sm"}>
              <span className={"px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm"} data-i18n={"step3Tag"}>{"Step 3"}</span>
              <div className={"w-10 h-10 rounded-lg bg-light-surface border border-light-outline-variant flex items-center justify-center"}>
                <span className={"material-symbols-outlined text-[20px] text-light-secondary"} aria-hidden={"true"}>{"payments"}</span>
              </div>
            </div>
            <div className={"flex flex-col gap-gutter-xs"}>
              <h3 className={"font-title text-title-md text-light-primary"} data-i18n={"step3Title"}>{"Complete Your Payment"}</h3>
              <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"step3Desc"}>{" Confirm your booking with a clear and straightforward checkout process. "}</p>
            </div>
          </div>
          <div className={"h-full bg-light-background rounded-xl border border-light-purple-border p-gutter-lg flex flex-col gap-gutter-md"}>
            <div className={"flex items-center justify-between gap-gutter-sm"}>
              <span className={"px-2.5 py-1 rounded-full bg-light-purple-container text-light-on-purple-container text-label-sm"} data-i18n={"step4Tag"}>{"Step 4"}</span>
              <div className={"w-10 h-10 rounded-lg bg-light-surface border border-light-purple-border flex items-center justify-center"}>
                <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"qr_code_2"}</span>
              </div>
            </div>
            <div className={"flex flex-col gap-gutter-xs"}>
              <h3 className={"font-title text-title-md text-light-primary"} data-i18n={"step4Title"}>{"Get Your Digital QR Ticket"}</h3>
              <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"step4Desc"}>{" Receive your digital QR ticket immediately in your account for smooth boarding. "}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id={"faq"} className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-section md:py-16"}>
      <div className={"flex flex-col items-center text-center gap-gutter-sm mb-gutter-xl"}>
        <span className={"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"} data-i18n={"faqBadge"}>{" Common Questions "}</span>
        <h2 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"faqTitle"}>{" Frequently Asked Questions "}</h2>
        <p className={"text-body-md md:text-body-lg text-light-on-surface-variant max-w-2xl text-pretty"} data-i18n={"faqSubtitle"}>{" Everything you need to know about browsing bus trips, booking seats, payments, and digital QR tickets. "}</p>
      </div>
      <div className={"max-w-3xl mx-auto flex flex-col gap-gutter-md"} id={"faqAccordion"}>
        <div className={"faq-item bg-light-surface rounded-xl border border-light-purple-border shadow-sm overflow-hidden transition-colors duration-state-change"}>
          <button type={"button"} aria-expanded={"true"} aria-controls={"faq-answer-1"} className={"faq-trigger w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"}>
            <span className={"font-title text-title-md text-light-primary"} data-i18n={"faqQ1"}>{"How do I browse available university bus trips on MASAR?"}</span>
            <span className={"faq-icon material-symbols-outlined text-[22px] text-light-purple shrink-0 transition-transform duration-state-change rotate-180"} aria-hidden={"true"}>{"expand_more"}</span>
          </button>
          <div id={"faq-answer-1"} className={"faq-panel px-gutter-lg pb-gutter-md"}>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"faqA1"}>{" Sign in or create a student account to view all available bus routes, departure schedules, pickup locations, and remaining seats for your university. "}</p>
          </div>
        </div>
        <div className={"faq-item bg-light-surface rounded-xl border border-light-outline-variant shadow-sm overflow-hidden transition-colors duration-state-change"}>
          <button type={"button"} aria-expanded={"false"} aria-controls={"faq-answer-2"} className={"faq-trigger w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"}>
            <span className={"font-title text-title-md text-light-primary"} data-i18n={"faqQ2"}>{"How do I book a seat on a bus trip?"}</span>
            <span className={"faq-icon material-symbols-outlined text-[22px] text-light-purple shrink-0 transition-transform duration-state-change"} aria-hidden={"true"}>{"expand_more"}</span>
          </button>
          <div id={"faq-answer-2"} hidden={true} className={"faq-panel px-gutter-lg pb-gutter-md"}>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"faqA2"}>{" Choose your preferred trip from the organized schedule, select your seat, and proceed to complete your booking confirmation. "}</p>
          </div>
        </div>
        <div className={"faq-item bg-light-surface rounded-xl border border-light-outline-variant shadow-sm overflow-hidden transition-colors duration-state-change"}>
          <button type={"button"} aria-expanded={"false"} aria-controls={"faq-answer-3"} className={"faq-trigger w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"}>
            <span className={"font-title text-title-md text-light-primary"} data-i18n={"faqQ3"}>{"How does payment work for bus tickets?"}</span>
            <span className={"faq-icon material-symbols-outlined text-[22px] text-light-purple shrink-0 transition-transform duration-state-change"} aria-hidden={"true"}>{"expand_more"}</span>
          </button>
          <div id={"faq-answer-3"} hidden={true} className={"faq-panel px-gutter-lg pb-gutter-md"}>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"faqA3"}>{" After selecting your trip and seat, you can complete your payment directly during checkout to confirm your reservation right away. "}</p>
          </div>
        </div>
        <div className={"faq-item bg-light-surface rounded-xl border border-light-outline-variant shadow-sm overflow-hidden transition-colors duration-state-change"}>
          <button type={"button"} aria-expanded={"false"} aria-controls={"faq-answer-4"} className={"faq-trigger w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"}>
            <span className={"font-title text-title-md text-light-primary"} data-i18n={"faqQ4"}>{"How do I receive and use my digital QR ticket?"}</span>
            <span className={"faq-icon material-symbols-outlined text-[22px] text-light-purple shrink-0 transition-transform duration-state-change"} aria-hidden={"true"}>{"expand_more"}</span>
          </button>
          <div id={"faq-answer-4"} hidden={true} className={"faq-panel px-gutter-lg pb-gutter-md"}>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"faqA4"}>{" Once payment is completed, your digital QR ticket is generated immediately in your MASAR account. Simply show the QR code when boarding the university bus. "}</p>
          </div>
        </div>
        <div className={"faq-item bg-light-surface rounded-xl border border-light-outline-variant shadow-sm overflow-hidden transition-colors duration-state-change"}>
          <button type={"button"} aria-expanded={"false"} aria-controls={"faq-answer-5"} className={"faq-trigger w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"}>
            <span className={"font-title text-title-md text-light-primary"} data-i18n={"faqQ5"}>{"Can I manage all my bus tickets in one place?"}</span>
            <span className={"faq-icon material-symbols-outlined text-[22px] text-light-purple shrink-0 transition-transform duration-state-change"} aria-hidden={"true"}>{"expand_more"}</span>
          </button>
          <div id={"faq-answer-5"} hidden={true} className={"faq-panel px-gutter-lg pb-gutter-md"}>
            <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"faqA5"}>{" Yes. Your MASAR account keeps your upcoming trips, schedules, and active digital QR tickets organized in one place for easy access. "}</p>
          </div>
        </div>
      </div>
    </section>
  </main>
  <footer id={"contact-us"} className={"w-full bg-light-primary text-light-on-primary border-t-4 border-light-purple"}>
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
              <a href={"/privacy#privacy-policy"} className={"text-body-md text-dark-outline hover:text-light-on-primary transition-colors"} data-i18n={"privacyPolicyLink"}>{"Privacy Policy"}</a>
            </li>
            <li>
              <a href={"/privacy#terms-of-use"} className={"text-body-md text-dark-outline hover:text-light-on-primary transition-colors"} data-i18n={"termsOfUseLink"}>{"Terms of Use"}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className={"mt-gutter-xl pt-gutter-lg border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm"}>
        <span className={"text-label-sm text-dark-outline"} data-i18n={"footerCopy"}>{"© 2026 MASAR. University Bus Ticket Booking & Management."}</span>
        <span className={"text-label-sm text-dark-primary"} data-i18n={"footerEmail"}>{"support@masar-bus.edu"}</span>
      </div>
    </div>
  
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl pb-4 text-label-sm"><a href="/operator/dashboard" className="text-white underline underline-offset-4" data-i18n="operatorPreview">Operator portal preview</a></div>
</footer>
</div>
  </PageFrame>;
}
