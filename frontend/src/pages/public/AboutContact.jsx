import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/AboutContact.js';

import asset0 from '../../assets/stitch/masar-logo.png';
import asset1 from '../../assets/stitch/about-us-contact-us-illustration.png';

// Visual structure converted from the team's approved Stitch export.
export default function AboutContact() {
  return <PageFrame init={init} title={"About Us & Contact Us — MASAR"} section="public">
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
        <a href={"/about#about-us"} className={"text-label-lg text-light-purple transition-colors duration-state-change"} data-i18n={"navAbout"}>{"About Us"}</a>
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
        <a href={"/"} className={"px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-purple-container"} data-i18n={"navHome"}>{"Home"}</a>
        <a href={"/#how-it-works"} className={"px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-purple-container"} data-i18n={"navHowItWorks"}>{"How It Works"}</a>
        <a href={"/#faq"} className={"px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-purple-container"} data-i18n={"navFaq"}>{"FAQ"}</a>
        <a href={"/about#about-us"} className={"px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-purple bg-light-purple-container/60"} data-i18n={"navAbout"}>{"About Us"}</a>
        <a href={"/about#contact-us"} className={"px-gutter-sm py-gutter-xs rounded-md text-label-lg text-light-on-surface-variant hover:bg-light-purple-container"} data-i18n={"navContact"}>{"Contact Us"}</a>
        <div className={"grid grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant sm:hidden"}>
          <a href={"/login"} className={"inline-flex items-center justify-center min-h-10 px-gutter-md rounded-full border border-light-outline-variant text-label-lg text-light-primary"} data-i18n={"navSignIn"}>{"Sign In"}</a>
          <a href={"/signup"} className={"inline-flex items-center justify-center min-h-10 px-gutter-md rounded-full bg-light-primary text-label-lg text-light-on-primary"} data-i18n={"navSignUp"}>{"Sign Up"}</a>
        </div>
      </nav>
    </div>
  </header>
  <main className={"flex-1"}>
    <section id={"about-us"} className={"relative w-full overflow-hidden scroll-mt-20"}>
      <img src={asset1} alt={""} aria-hidden={"true"} className={"absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none rtl:-scale-x-100"} />
      <div aria-hidden={"true"} className={"absolute inset-0 bg-light-background/88 lg:bg-transparent lg:bg-gradient-to-r lg:from-light-background lg:via-light-background/70 lg:to-transparent rtl:lg:bg-gradient-to-l pointer-events-none"}></div>
      <div className={"relative z-10 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-section md:py-16"}>
        <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"}>
          <div className={"lg:col-span-6 flex flex-col gap-gutter-lg"}>
            <div className={"flex flex-col gap-gutter-sm"}>
              <span className={"inline-flex items-center self-start gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
                <span className={"material-symbols-outlined text-[16px] text-light-purple"} aria-hidden={"true"}>{"directions_bus"}</span>
                <span data-i18n={"aboutBadge"}>{"University Bus Platform"}</span>
              </span>
              <h1 className={"font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance"} data-i18n={"aboutTitle"}>{" About MASAR "}</h1>
              <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"aboutIntro"}></p>
              <p></p>
            </div>
            <div className={"grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch"}>
              <article className={"h-full bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-sm"}>
                <div className={"w-10 h-10 rounded-lg bg-light-primary-container flex items-center justify-center"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-secondary"} aria-hidden={"true"}>{"flag"}</span>
                </div>
                <h2 className={"font-title text-title-md text-light-primary"} data-i18n={"missionTitle"}>{"Our Mission"}</h2>
                <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"missionDesc"}></p>
                <p></p>
              </article>
              <article className={"h-full bg-light-surface/95 backdrop-blur-sm rounded-xl border border-light-purple-border p-gutter-lg shadow-sm flex flex-col gap-gutter-sm"}>
                <div className={"w-10 h-10 rounded-lg bg-light-purple-container flex items-center justify-center"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"visibility"}</span>
                </div>
                <h2 className={"font-title text-title-md text-light-primary"} data-i18n={"visionTitle"}>{"Our Vision"}</h2>
                <p className={"text-body-md text-light-on-surface-variant text-pretty"} data-i18n={"visionDesc"}></p>
                <p></p>
              </article>
            </div>
          </div>
          <div className={"hidden lg:block lg:col-span-6 min-h-[380px]"} aria-hidden={"true"}></div>
        </div>
      </div>
    </section>
    <section id={"contact-us"} className={"w-full bg-light-surface border-t border-light-outline-variant py-section md:py-16 scroll-mt-20"}>
      <div className={"w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl"}>
        <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"}>
          <div className={"lg:col-span-5 flex flex-col gap-gutter-lg"}>
            <div className={"flex flex-col gap-gutter-sm"}>
              <span className={"inline-flex items-center self-start gap-1.5 px-3 py-1 rounded-full bg-light-purple-container text-light-on-purple-container border border-light-purple-border text-label-sm"}>
                <span className={"material-symbols-outlined text-[16px] text-light-purple"} aria-hidden={"true"}>{"support_agent"}</span>
                <span data-i18n={"contactBadge"}>{"Contact MASAR"}</span>
              </span>
              <h2 className={"font-headline text-headline-md md:text-headline-lg text-light-primary text-balance"} data-i18n={"contactTitle"}>{" Get in Touch "}</h2>
              <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty"} data-i18n={"contactSubtitle"}>{" Have a question about university bus trips, seat reservations, or digital QR tickets? Send a message to the MASAR team using the form or official channels below. "}</p>
            </div>
            <div className={"flex flex-col gap-gutter-md"}>
              <div className={"bg-light-background rounded-xl border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md"}>
                <div className={"w-11 h-11 rounded-lg bg-light-purple-container border border-light-purple-border flex items-center justify-center shrink-0"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"mail"}</span>
                </div>
                <div className={"flex flex-col"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"infoEmailLabel"}>{"Official Email"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"infoEmailValue"}>{"[Official Email Placeholder]"}</span>
                </div>
              </div>
              <div className={"bg-light-background rounded-xl border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md"}>
                <div className={"w-11 h-11 rounded-lg bg-light-primary-container flex items-center justify-center shrink-0"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-secondary"} aria-hidden={"true"}>{"call"}</span>
                </div>
                <div className={"flex flex-col"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"infoPhoneLabel"}>{"Phone Number"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"infoPhoneValue"}>{"[Official Phone Number Placeholder]"}</span>
                </div>
              </div>
              <div className={"bg-light-background rounded-xl border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md"}>
                <div className={"w-11 h-11 rounded-lg bg-light-purple-container border border-light-purple-border flex items-center justify-center shrink-0"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-purple"} aria-hidden={"true"}>{"location_on"}</span>
                </div>
                <div className={"flex flex-col"}>
                  <span className={"text-label-sm text-light-on-surface-variant"} data-i18n={"infoLocationLabel"}>{"Location"}</span>
                  <span className={"font-title text-title-md text-light-primary"} data-i18n={"infoLocationValue"}>{"[Official Location Placeholder]"}</span>
                </div>
              </div>
            </div>
          </div>
          <div className={"lg:col-span-7"}>
            <div className={"bg-light-background rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"}>
              <header className={"flex flex-col gap-gutter-xs"}>
                <h3 className={"font-headline text-headline-md text-light-primary"} data-i18n={"formTitle"}>{"Send Us a Message"}</h3>
                <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"formSubtitle"}>{" Fill out your details below and we will review your inquiry. "}</p>
              </header>
              <div id={"contactAlert"} hidden={true} role={"status"} className={"flex items-center gap-gutter-sm p-gutter-md rounded-md bg-light-success-container text-light-on-success-container"}>
                <span className={"material-symbols-outlined text-[20px] shrink-0"} aria-hidden={"true"}>{"check_circle"}</span>
                <span id={"contactAlertText"} className={"text-body-md"}></span>
              </div>
              <form id={"contactForm"} className={"flex flex-col gap-gutter-md"} noValidate={true}>
                <div className={"grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"}>
                  <label className={"flex flex-col gap-gutter-xs"}>
                    <span className={"text-label-lg text-light-on-surface"} data-i18n={"fullNameLabel"}>{"Full Name"}</span>
                    <div className={"relative flex items-center"}>
                      <span className={"material-symbols-outlined text-[20px] text-light-outline absolute start-3 pointer-events-none"} aria-hidden={"true"}>{"person"}</span>
                      <input id={"fullNameInput"} type={"text"} required={true} autoComplete={"name"} placeholder={"Enter your full name"} data-i18n-placeholder={"fullNamePlaceholder"} className={"w-full min-h-12 ps-10 pe-gutter-md py-gutter-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-purple focus:ring-2 focus:ring-light-purple/20 transition-colors duration-state-change"} />
                    </div>
                    <span id={"fullNameError"} hidden={true} role={"alert"} className={"text-label-sm text-light-error"} data-i18n={"fullNameError"}>{" Please enter your full name. "}</span>
                  </label>
                  <label className={"flex flex-col gap-gutter-xs"}>
                    <span className={"text-label-lg text-light-on-surface"} data-i18n={"emailLabel"}>{"Email Address"}</span>
                    <div className={"relative flex items-center"}>
                      <span className={"material-symbols-outlined text-[20px] text-light-outline absolute start-3 pointer-events-none"} aria-hidden={"true"}>{"mail"}</span>
                      <input id={"emailInput"} type={"email"} required={true} autoComplete={"email"} inputMode={"email"} placeholder={"name@example.com"} data-i18n-placeholder={"emailPlaceholder"} className={"w-full min-h-12 ps-10 pe-gutter-md py-gutter-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-purple focus:ring-2 focus:ring-light-purple/20 transition-colors duration-state-change"} />
                    </div>
                    <span id={"emailError"} hidden={true} role={"alert"} className={"text-label-sm text-light-error"} data-i18n={"emailError"}>{" Please enter a valid email address. "}</span>
                  </label>
                </div>
                <label className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-lg text-light-on-surface"} data-i18n={"subjectLabel"}>{"Subject"}</span>
                  <div className={"relative flex items-center"}>
                    <span className={"material-symbols-outlined text-[20px] text-light-outline absolute start-3 pointer-events-none"} aria-hidden={"true"}>{"subject"}</span>
                    <input id={"subjectInput"} type={"text"} required={true} placeholder={"How can we help you?"} data-i18n-placeholder={"subjectPlaceholder"} className={"w-full min-h-12 ps-10 pe-gutter-md py-gutter-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-purple focus:ring-2 focus:ring-light-purple/20 transition-colors duration-state-change"} />
                  </div>
                  <span id={"subjectError"} hidden={true} role={"alert"} className={"text-label-sm text-light-error"} data-i18n={"subjectError"}>{" Please enter a subject. "}</span>
                </label>
                <label className={"flex flex-col gap-gutter-xs"}>
                  <span className={"text-label-lg text-light-on-surface"} data-i18n={"messageLabel"}>{"Message"}</span>
                  <textarea id={"messageInput"} rows={"4"} required={true} placeholder={"Write your message here..."} data-i18n-placeholder={"messagePlaceholder"} className={"w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-purple focus:ring-2 focus:ring-light-purple/20 transition-colors duration-state-change"}></textarea>
                  <span id={"messageError"} hidden={true} role={"alert"} className={"text-label-sm text-light-error"} data-i18n={"messageError"}>{" Please enter your message. "}</span>
                </label>
                <button type={"submit"} className={"w-full sm:w-auto self-start inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-xl py-gutter-sm mt-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple focus-visible:ring-offset-2 active:scale-[0.99] transition-colors duration-state-change ease-state-change"}>
                  <span className={"text-label-lg"} data-i18n={"sendBtn"}>{"Send Message"}</span>
                  <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"send"}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
  <footer className={"w-full bg-light-primary text-light-on-primary border-t-4 border-light-purple"}>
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
        <span className={"text-label-sm text-dark-primary"} data-i18n={"footerContactPlaceholder"}>{"[Official Support Contact Placeholder]"}</span>
      </div>
    </div>
  </footer>
</div>
  </PageFrame>;
}
