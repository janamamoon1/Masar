// Scoped preview interactions migrated from the provided Stitch export.
// API-backed behavior belongs in services; this controller is only the UI demo.
export default function init({ document, listen, setTimeout, setInterval, clearTimeout, clearInterval, syncLanguage, getLanguage, syncRole, getRole, sessionStorage }) {

      const CONSENT_STORAGE_KEY = "masar_student_consent_v1";
      const CONSENT_POLICY_VERSION = "2026-04";

      const translations = {
        en: {
          previewNotice: "Frontend demo — use sample data only. No real authentication.",
          brandName: "MASAR",
          brandTagline: "University Bus Portal",
          platformBadge: "University Bus Ticket Booking",
          heroTitle: "Your University Bus Journey, Made Easier.",
          heroSubtitle: "Book your bus trips, explore available schedules, and manage your university transportation in one place.",
          feature1: "Easy Bus Booking",
          feature2: "Organized Trip Schedules",
          feature3: "Digital QR Tickets",
          formTitle: "Student Sign In",
          formSubtitle: "Sign in to access your bus bookings and digital tickets.",
          emailLabel: "Email Address",
          emailPlaceholder: "name@example.com",
          emailError: "Please enter a valid email address.",
          passwordLabel: "Password",
          passwordPlaceholder: "Enter your password",
          passwordError: "Please enter your password.",
          rememberMe: "Keep me signed in",
          forgotPassword: "Forgot Password?",
          signInBtn: "Sign In",
          newToMasar: "New to MASAR?",
          createAccountBtn: "Create Account",
          footerCopy: "© 2026 MASAR. University Bus Ticket Booking & Management.",
          privacyLink: "Privacy Policy",
          helpLink: "Support",
          toggleLabel: "العربية",
          successMsg: "Demo sign-in complete! Opening the student dashboard...",
          continueDashboard: "Continue to Dashboard",
          consentTitle: "Privacy Policy & Terms of Use",
          consentMessage: "Before accessing your MASAR student dashboard, please review and accept our Privacy Policy and Terms of Use.",
          consentLegalLink: "Privacy Policy & Terms of Use",
          consentAcceptBtn: "Accept",
          consentDeclineBtn: "Decline",
          consentDeclinedMsg: "You must accept the Privacy Policy and Terms of Use to access the MASAR Student Portal."
        },
        ar: {
          previewNotice: "نسخة تجريبية للواجهات — استخدم بيانات تجريبية فقط. لا توجد مصادقة حقيقية.",
          brandName: "مسار | MASAR",
          brandTagline: "بوابة حافلات الجامعة",
          platformBadge: "حجز وإدارة تذاكر حافلات الجامعة",
          heroTitle: "رحلتك بالحافلة الجامعية، أسهل مع مسار.",
          heroSubtitle: "احجز رحلات الحافلة، استعرض الجداول المتاحة، وأدر تنقلاتك الجامعية في مكان واحد.",
          feature1: "حجز سهل للحافلات",
          feature2: "جداول رحلات منظمة",
          feature3: "تذاكر رقمية برمز QR",
          formTitle: "تسجيل دخول الطالب",
          formSubtitle: "سجّل الدخول للوصول إلى حجوزات الحافلة وتذاكرك الرقمية.",
          emailLabel: "البريد الإلكتروني",
          emailPlaceholder: "name@example.com",
          emailError: "يرجى إدخال بريد إلكتروني صحيح.",
          passwordLabel: "كلمة المرور",
          passwordPlaceholder: "أدخل كلمة المرور",
          passwordError: "يرجى إدخال كلمة المرور.",
          rememberMe: "تذكرني",
          forgotPassword: "نسيت كلمة المرور؟",
          signInBtn: "تسجيل الدخول",
          newToMasar: "جديد في مسار؟",
          createAccountBtn: "إنشاء حساب",
          footerCopy: "© 2026 مسار (MASAR). منصة حجز وإدارة تذاكر حافلات الجامعة.",
          privacyLink: "سياسة الخصوصية",
          helpLink: "الدعم",
          toggleLabel: "English",
          successMsg: "تم تسجيل الدخول التجريبي! جاري فتح لوحة الطالب...",
          continueDashboard: "المتابعة إلى لوحة الطالب",
          consentTitle: "سياسة الخصوصية وشروط الاستخدام",
          consentMessage: "قبل الدخول إلى لوحة الطالب في مسار، يرجى مراجعة سياسة الخصوصية وشروط الاستخدام والموافقة عليهما.",
          consentLegalLink: "سياسة الخصوصية وشروط الاستخدام",
          consentAcceptBtn: "موافقة",
          consentDeclineBtn: "عدم الموافقة",
          consentDeclinedMsg: "يجب الموافقة على سياسة الخصوصية وشروط الاستخدام للوصول إلى بوابة الطالب في مسار."
        }
      };

      let currentLang = "en";
      let currentAlertState = null; // "success" | "declined" | null
      let pendingAuthEmail = null;

      const htmlEl = document.documentElement;
      const langToggleBtn = document.getElementById("langToggleBtn");
      const langToggleLabel = document.getElementById("langToggleLabel");
      const togglePasswordBtn = document.getElementById("togglePasswordBtn");
      const togglePasswordIcon = document.getElementById("togglePasswordIcon");
      const passwordInput = document.getElementById("passwordInput");
      const emailInput = document.getElementById("emailInput");
      const emailError = document.getElementById("emailError");
      const passwordError = document.getElementById("passwordError");
      const authAlert = document.getElementById("authAlert");
      const authAlertIcon = document.getElementById("authAlertIcon");
      const authAlertText = document.getElementById("authAlertText");
      const dashboardContinueLink = document.getElementById("dashboardContinueLink");
      const signInForm = document.getElementById("signInForm");

      const consentModal = document.getElementById("consentModal");
      const consentAcceptBtn = document.getElementById("consentAcceptBtn");
      const consentDeclineBtn = document.getElementById("consentDeclineBtn");

      function readConsentStore() {
        try {
          const raw = sessionStorage.getItem(CONSENT_STORAGE_KEY);
          return raw ? JSON.parse(raw) : {};
        } catch (err) {
          return {};
        }
      }

      function writeConsentStore(store) {
        try {
          sessionStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(store));
        } catch (err) {
          // Prototype fallback when storage is unavailable
        }
      }

      function hasAcceptedConsent(email) {
        const key = String(email || "").trim().toLowerCase();
        if (!key) return false;
        const store = readConsentStore();
        return Boolean(store[key] && store[key].version === CONSENT_POLICY_VERSION);
      }

      function recordConsent(email) {
        const key = String(email || "").trim().toLowerCase();
        if (!key) return;
        const store = readConsentStore();
        store[key] = {
          version: CONSENT_POLICY_VERSION,
          acceptedAt: new Date().toISOString()
        };
        writeConsentStore(store);
      }

      function showAuthAlert(type) {
        currentAlertState = type;
        if (type === "declined") {
          authAlert.setAttribute("role", "alert");
          authAlert.className = "flex flex-wrap items-center justify-between gap-gutter-sm p-gutter-md rounded-md bg-light-error-container text-light-on-error-container";
          authAlertIcon.textContent = "error";
          authAlertText.textContent = translations[currentLang].consentDeclinedMsg;
          dashboardContinueLink.hidden = true;
        } else {
          authAlert.setAttribute("role", "status");
          authAlert.className = "flex flex-wrap items-center justify-between gap-gutter-sm p-gutter-md rounded-md bg-light-success-container text-light-on-success-container";
          authAlertIcon.textContent = "check_circle";
          authAlertText.textContent = translations[currentLang].successMsg;
          dashboardContinueLink.hidden = false;
        }
        authAlert.hidden = false;
      }

      function hideAuthAlert() {
        currentAlertState = null;
        authAlert.hidden = true;
        dashboardContinueLink.hidden = true;
      }

      function proceedToDashboard() {
        showAuthAlert("success");
        setTimeout(() => {
          dashboardContinueLink.click();
        }, 600);
      }

      function applyLanguage(lang) {
        syncLanguage(lang);
        currentLang = lang;
        const dict = translations[lang];
        htmlEl.setAttribute("lang", lang);
        htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
        langToggleLabel.textContent = dict.toggleLabel;

        document.querySelectorAll("[data-i18n]").forEach((el) => {
          const key = el.getAttribute("data-i18n");
          if (dict[key]) el.textContent = dict[key];
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
          const key = el.getAttribute("data-i18n-placeholder");
          if (dict[key]) el.setAttribute("placeholder", dict[key]);
        });

        if (currentAlertState === "declined") {
          authAlertText.textContent = dict.consentDeclinedMsg;
        } else if (currentAlertState === "success") {
          authAlertText.textContent = dict.successMsg;
        }
      }

      listen(langToggleBtn, "click", () => {
        applyLanguage(currentLang === "en" ? "ar" : "en");
      });

      listen(togglePasswordBtn, "click", () => {
        const isPassword = passwordInput.getAttribute("type") === "password";
        passwordInput.setAttribute("type", isPassword ? "text" : "password");
        togglePasswordIcon.textContent = isPassword ? "visibility_off" : "visibility";
        togglePasswordBtn.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
      });

      listen(signInForm, "submit", (e) => {
        e.preventDefault();
        let valid = true;

        if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(emailInput.value.trim())) {
          emailError.hidden = false;
          emailInput.setAttribute("aria-invalid", "true");
          valid = false;
        } else {
          emailError.hidden = true;
          emailInput.removeAttribute("aria-invalid");
        }

        if (!passwordInput.value.trim()) {
          passwordError.hidden = false;
          passwordInput.setAttribute("aria-invalid", "true");
          valid = false;
        } else {
          passwordError.hidden = true;
          passwordInput.removeAttribute("aria-invalid");
        }

        if (!valid) {
          hideAuthAlert();
          return;
        }

        const authenticatedEmail = "demo-student";
        if (hasAcceptedConsent(authenticatedEmail)) {
          proceedToDashboard();
        } else {
          hideAuthAlert();
          pendingAuthEmail = authenticatedEmail;
          consentModal.hidden = false;
          consentAcceptBtn.focus();
        }
      });

      listen(consentAcceptBtn, "click", () => {
        if (pendingAuthEmail) {
          recordConsent(pendingAuthEmail);
        }
        consentModal.hidden = true;
        pendingAuthEmail = null;
        proceedToDashboard();
      });

      listen(consentDeclineBtn, "click", () => {
        consentModal.hidden = true;
        pendingAuthEmail = null;
        showAuthAlert("declined");
      });
    
  applyLanguage(getLanguage());

}
