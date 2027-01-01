import PageFrame from '../../components/stitch/PageFrame.jsx';
import init from '../../controllers/SignUp.js';

import asset0 from '../../assets/stitch/student-sign-in-illustration.png';
import asset1 from '../../assets/stitch/masar-logo.png';

// Visual structure converted from the team's approved Stitch export.
export default function SignUp() {
  return <PageFrame init={init} title={"Student Sign Up — MASAR"} section="auth">
<div className={"relative min-h-screen flex flex-col overflow-hidden bg-light-background"}>
  <div className={"fixed inset-0 z-0 pointer-events-none select-none"} aria-hidden={"true"}>
    <img src={asset0} alt={""} className={"w-full h-full object-cover object-center"} />
    <div className={"absolute inset-0 bg-light-background/10"}></div>
    <div className={"absolute inset-0 bg-gradient-to-r from-light-background/90 via-light-background/55 to-light-background/5 rtl:bg-gradient-to-l"}></div>
    <div className={"absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-light-background/55 to-transparent"}></div>
    <div className={"absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-light-background/65 to-transparent"}></div>
  </div>
  <header className={"relative z-10 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-md flex items-center justify-between"}>
    <a href={"/"} className={"inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-lg bg-light-surface/85 backdrop-blur-sm px-3 py-1.5 border border-light-outline-variant/80 shadow-sm"}>
      <img src={asset1} alt={"MASAR Logo"} className={"w-10 h-10 object-contain rounded-md bg-light-surface p-1"} />
      <div className={"flex flex-col"}>
        <span className={"font-title text-title-lg text-light-primary leading-none tracking-wider"} data-i18n={"brandName"}>{"MASAR"}</span>
        <span className={"font-label text-label-sm text-light-secondary"} data-i18n={"brandTagline"}>{"University Bus Portal"}</span>
      </div>
    </a>
    <div className={"flex items-center gap-gutter-sm"}>
      <button id={"langToggleBtn"} type={"button"} aria-label={"Switch language between English and Arabic"} className={"inline-flex items-center justify-center gap-gutter-xs min-h-[40px] px-gutter-md py-gutter-xs rounded-full bg-light-surface/90 backdrop-blur-sm text-light-primary border border-light-outline-variant hover:border-light-secondary hover:bg-light-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change ease-state-change shadow-sm"}>
        <span className={"material-symbols-outlined text-[18px] text-light-secondary"} aria-hidden={"true"}>{"translate"}</span>
        <span id={"langToggleLabel"} className={"text-label-lg"}>{"العربية"}</span>
      </button>
    </div>
  </header>
  <main className={"relative z-10 flex-1 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-md md:py-gutter-lg flex items-center"}>
    <div className={"w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"}>
      <section className={"lg:col-span-6 flex flex-col justify-center gap-gutter-lg py-gutter-md"}>
        <div className={"inline-flex items-center self-start gap-2 px-3.5 py-1.5 rounded-full bg-light-surface/90 backdrop-blur-sm border border-light-outline-variant text-light-primary shadow-sm"}>
          <span className={"material-symbols-outlined text-[16px] text-light-secondary"} aria-hidden={"true"}>{"directions_bus"}</span>
          <span className={"text-label-sm"} data-i18n={"platformBadge"}>{"University Bus Ticket Booking"}</span>
        </div>
        <div className={"flex flex-col gap-gutter-sm"}>
          <h1 className={"font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance"} data-i18n={"heroTitle"}>{" Start Your University Bus Journey. "}</h1>
          <p className={"text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose"} data-i18n={"heroSubtitle"}>{" Create your MASAR student account to browse available university bus trips, book your seats, and manage your digital tickets in one place. "}</p>
        </div>
        <div className={"grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-xs"}>
          <div className={"bg-light-surface/85 backdrop-blur-sm rounded-lg border border-light-outline-variant/90 p-gutter-md flex flex-col gap-gutter-xs shadow-sm"}>
            <div className={"w-9 h-9 rounded-md bg-light-primary-container flex items-center justify-center"}>
              <span className={"material-symbols-outlined text-[20px] text-light-secondary"} aria-hidden={"true"}>{"confirmation_number"}</span>
            </div>
            <span className={"text-title-md text-light-primary"} data-i18n={"feature1"}>{"Easy Bus Booking"}</span>
          </div>
          <div className={"bg-light-surface/85 backdrop-blur-sm rounded-lg border border-light-outline-variant/90 p-gutter-md flex flex-col gap-gutter-xs shadow-sm"}>
            <div className={"w-9 h-9 rounded-md bg-light-primary-container flex items-center justify-center"}>
              <span className={"material-symbols-outlined text-[20px] text-light-secondary"} aria-hidden={"true"}>{"schedule"}</span>
            </div>
            <span className={"text-title-md text-light-primary"} data-i18n={"feature2"}>{"Organized Trip Schedules"}</span>
          </div>
          <div className={"bg-light-surface/85 backdrop-blur-sm rounded-lg border border-light-outline-variant/90 p-gutter-md flex flex-col gap-gutter-xs shadow-sm"}>
            <div className={"w-9 h-9 rounded-md bg-light-primary-container flex items-center justify-center"}>
              <span className={"material-symbols-outlined text-[20px] text-light-secondary"} aria-hidden={"true"}>{"qr_code_2"}</span>
            </div>
            <span className={"text-title-md text-light-primary"} data-i18n={"feature3"}>{"Digital QR Tickets"}</span>
          </div>
        </div>
      </section>
      <section className={"lg:col-span-6 flex items-center justify-center lg:justify-end"}>
        <div className={"w-full max-w-lg bg-light-surface/95 backdrop-blur-md rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-[0_12px_40px_rgba(11,37,89,0.10)] flex flex-col gap-gutter-md"}>
          <header className={"flex flex-col gap-gutter-xs"}>
            <h2 className={"font-headline text-headline-md text-light-primary"} data-i18n={"formTitle"}>{"Student Sign Up"}</h2>
            <p className={"text-body-md text-light-on-surface-variant"} data-i18n={"formSubtitle"}>{" Create your account to browse university bus trips and book tickets. "}</p>
          </header>
          <div id={"authAlert"} hidden={true} role={"status"} className={"flex items-center gap-gutter-sm p-gutter-md rounded-md bg-light-success-container text-light-on-success-container"}>
            <span className={"material-symbols-outlined text-[20px] shrink-0"} aria-hidden={"true"}>{"check_circle"}</span>
            <span id={"authAlertText"} className={"text-body-md"}></span>
          </div>
          <p className="text-label-sm text-light-on-surface-variant" data-i18n="previewNotice">Frontend demo — use sample data only. No real authentication.</p>
<form id={"signUpForm"} className={"flex flex-col gap-gutter-md"} noValidate={true}>
            <label className={"flex flex-col gap-gutter-xs"}>
              <span className={"text-label-lg text-light-on-surface"} data-i18n={"fullNameLabel"}>{"Full Name"}</span>
              <div className={"relative flex items-center"}>
                <span className={"material-symbols-outlined text-[20px] text-light-outline absolute start-3 pointer-events-none"} aria-hidden={"true"}>{"person"}</span>
                <input id={"fullNameInput"} type={"text"} required={true} autoComplete={"name"} placeholder={"Enter your full name"} data-i18n-placeholder={"fullNamePlaceholder"} className={"w-full min-h-12 ps-10 pe-gutter-md py-gutter-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 transition-colors duration-state-change"} />
              </div>
              <span id={"fullNameError"} hidden={true} role={"alert"} className={"text-label-sm text-light-error"} data-i18n={"fullNameError"}>{" Please enter your full name. "}</span>
            </label>
            <label className={"flex flex-col gap-gutter-xs"}>
              <span className={"text-label-lg text-light-on-surface"} data-i18n={"emailLabel"}>{"Email Address"}</span>
              <div className={"relative flex items-center"}>
                <span className={"material-symbols-outlined text-[20px] text-light-outline absolute start-3 pointer-events-none"} aria-hidden={"true"}>{"mail"}</span>
                <input id={"emailInput"} type={"email"} required={true} autoComplete={"email"} inputMode={"email"} placeholder={"name@example.com"} data-i18n-placeholder={"emailPlaceholder"} className={"w-full min-h-12 ps-10 pe-gutter-md py-gutter-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 transition-colors duration-state-change"} />
              </div>
              <span id={"emailError"} hidden={true} role={"alert"} className={"text-label-sm text-light-error"} data-i18n={"emailError"}>{" Please enter a valid email address. "}</span>
            </label>
            <label className={"flex flex-col gap-gutter-xs"}>
              <span className={"text-label-lg text-light-on-surface"} data-i18n={"universityLabel"}>{"University"}</span>
              <div className={"relative flex items-center"}>
                <span className={"material-symbols-outlined text-[20px] text-light-outline absolute start-3 pointer-events-none"} aria-hidden={"true"}>{"school"}</span>
                <input id={"universityInput"} type={"text"} required={true} autoComplete={"organization"} placeholder={"Enter your university name"} data-i18n-placeholder={"universityPlaceholder"} className={"w-full min-h-12 ps-10 pe-gutter-md py-gutter-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 transition-colors duration-state-change"} />
              </div>
              <span id={"universityError"} hidden={true} role={"alert"} className={"text-label-sm text-light-error"} data-i18n={"universityError"}>{" Please enter your university name. "}</span>
            </label>
            <div className={"grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"}>
              <label className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-lg text-light-on-surface"} data-i18n={"passwordLabel"}>{"Password"}</span>
                <div className={"relative flex items-center"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-outline absolute start-3 pointer-events-none"} aria-hidden={"true"}>{"lock"}</span>
                  <input id={"passwordInput"} type={"password"} required={true} autoComplete={"new-password"} placeholder={"Create a password"} data-i18n-placeholder={"passwordPlaceholder"} className={"w-full min-h-12 ps-10 pe-11 py-gutter-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 transition-colors duration-state-change"} />
                  <button id={"togglePasswordBtn"} type={"button"} aria-label={"Show password"} className={"absolute end-2 inline-flex items-center justify-center w-9 h-9 rounded-md text-light-outline hover:text-light-primary hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change"}>
                    <span id={"togglePasswordIcon"} className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"visibility"}</span>
                  </button>
                </div>
                <span id={"passwordError"} hidden={true} role={"alert"} className={"text-label-sm text-light-error"} data-i18n={"passwordError"}>{" Password must be at least 8 characters. "}</span>
              </label>
              <label className={"flex flex-col gap-gutter-xs"}>
                <span className={"text-label-lg text-light-on-surface"} data-i18n={"confirmPasswordLabel"}>{"Confirm Password"}</span>
                <div className={"relative flex items-center"}>
                  <span className={"material-symbols-outlined text-[20px] text-light-outline absolute start-3 pointer-events-none"} aria-hidden={"true"}>{"lock"}</span>
                  <input id={"confirmPasswordInput"} type={"password"} required={true} autoComplete={"new-password"} placeholder={"Re-enter password"} data-i18n-placeholder={"confirmPasswordPlaceholder"} className={"w-full min-h-12 ps-10 pe-11 py-gutter-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 transition-colors duration-state-change"} />
                  <button id={"toggleConfirmPasswordBtn"} type={"button"} aria-label={"Show confirm password"} className={"absolute end-2 inline-flex items-center justify-center w-9 h-9 rounded-md text-light-outline hover:text-light-primary hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change"}>
                    <span id={"toggleConfirmPasswordIcon"} className={"material-symbols-outlined text-[20px]"} aria-hidden={"true"}>{"visibility"}</span>
                  </button>
                </div>
                <span id={"confirmPasswordError"} hidden={true} role={"alert"} className={"text-label-sm text-light-error"} data-i18n={"confirmPasswordError"}>{" Passwords do not match. "}</span>
              </label>
            </div>
            <div className={"flex flex-col gap-gutter-xs pt-gutter-xs"}>
              <label className={"inline-flex items-start gap-gutter-sm cursor-pointer select-none"}>
                <input id={"termsCheckbox"} type={"checkbox"} required={true} className={"w-4 h-4 mt-0.5 rounded-sm border-light-outline-variant text-light-secondary focus:ring-light-secondary"} />
                <span className={"text-body-md text-light-on-surface-variant leading-snug"}>
                  <span data-i18n={"termsPrefix"}>{"I agree to the"}</span>
                  <a href={"/privacy#privacy-policy"} className={"text-light-secondary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-sm"} data-i18n={"privacyPolicyLink"}>{"Privacy Policy"}</a>
                  <span data-i18n={"termsAnd"}>{"and"}</span>
                  <a href={"/privacy#terms-of-use"} className={"text-light-secondary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-sm"} data-i18n={"termsOfUseLink"}>{"Terms of Use"}</a>
                  <span data-i18n={"termsSuffix"}>{"."}</span>
                </span>
              </label>
              <span id={"termsError"} hidden={true} role={"alert"} className={"text-label-sm text-light-error"} data-i18n={"termsError"}>{" Please agree to the Privacy Policy and Terms of Use to continue. "}</span>
            </div>
            <button type={"submit"} className={"w-full inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-lg py-gutter-sm mt-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 active:scale-[0.99] transition-colors duration-state-change ease-state-change"}>
              <span className={"text-label-lg"} data-i18n={"createAccountBtn"}>{"Create Account"}</span>
              <span className={"material-symbols-outlined text-[18px] rtl:rotate-180"} aria-hidden={"true"}>{"arrow_forward"}</span>
            </button>
          </form>
          <div className={"flex items-center justify-center gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant"}>
            <span className={"text-body-md text-light-on-surface-variant"} data-i18n={"alreadyHaveAccount"}>{"Already have an account?"}</span>
            <a href={"/login"} className={"text-label-lg text-light-secondary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-sm"} data-i18n={"signInLink"}>{"Sign In"}</a>
          </div>
        </div>
      </section>
    </div>
  </main>
  <footer className={"relative z-10 w-full max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm text-light-on-surface"}>
    <span className={"text-label-sm"} data-i18n={"footerCopy"}>{"© 2026 MASAR. University Bus Ticket Booking & Management."}</span>
    <div className={"flex items-center gap-gutter-md"}>
      <a href={"/privacy#privacy-policy"} className={"text-label-sm hover:text-light-secondary transition-colors"} data-i18n={"privacyLink"}>{"Privacy Policy"}</a>
      <a href={"/about#contact-us"} className={"text-label-sm hover:text-light-secondary transition-colors"} data-i18n={"helpLink"}>{"Support"}</a>
    </div>
  </footer>
</div>
  </PageFrame>;
}
