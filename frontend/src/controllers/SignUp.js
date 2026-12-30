// Scoped preview interactions migrated from the provided Stitch export.
// API-backed behavior belongs in services; this controller is only the UI demo.
export default function init({ document, listen, setTimeout, setInterval, clearTimeout, clearInterval, syncLanguage, getLanguage, syncRole, getRole, sessionStorage }) {

      const translations = {
        en: {
          previewNotice: "Frontend demo — use sample data only. No real authentication.",
          brandName: "MASAR",
          brandTagline: "University Bus Portal",
          platformBadge: "University Bus Ticket Booking",
          heroTitle: "Start Your University Bus Journey.",
          heroSubtitle: "Create your MASAR student account to browse available university bus trips, book your seats, and manage your digital tickets in one place.",
          feature1: "Easy Bus Booking",
          feature2: "Organized Trip Schedules",
          feature3: "Digital QR Tickets",
          formTitle: "Student Sign Up",
          formSubtitle: "Create your account to browse university bus trips and book tickets.",
          fullNameLabel: "Full Name",
          fullNamePlaceholder: "Enter your full name",
          fullNameError: "Please enter your full name.",
          emailLabel: "Email Address",
          emailPlaceholder: "name@example.com",
          emailError: "Please enter a valid email address.",
          universityLabel: "University",
          universityPlaceholder: "Enter your university name",
          universityError: "Please enter your university name.",
          passwordLabel: "Password",
          passwordPlaceholder: "Create a password",
          passwordError: "Password must be at least 8 characters.",
          confirmPasswordLabel: "Confirm Password",
          confirmPasswordPlaceholder: "Re-enter password",
          confirmPasswordError: "Passwords do not match.",
          termsPrefix: "I agree to the",
          privacyPolicyLink: "Privacy Policy",
          termsAnd: "and",
          termsOfUseLink: "Terms of Use",
          termsSuffix: ".",
          termsError: "Please agree to the Privacy Policy and Terms of Use to continue.",
          createAccountBtn: "Create Account",
          alreadyHaveAccount: "Already have an account?",
          signInLink: "Sign In",
          footerCopy: "© 2026 MASAR. University Bus Ticket Booking & Management.",
          privacyLink: "Privacy Policy",
          helpLink: "Support",
          toggleLabel: "العربية",
          successMsg: "Demo form accepted. No account was created. You can continue to sign in."
        },
        ar: {
          previewNotice: "نسخة تجريبية للواجهات — استخدم بيانات تجريبية فقط. لا توجد مصادقة حقيقية.",
          brandName: "مسار | MASAR",
          brandTagline: "بوابة حافلات الجامعة",
          platformBadge: "حجز وإدارة تذاكر حافلات الجامعة",
          heroTitle: "ابدأ رحلتك بالحافلة الجامعية مع مسار.",
          heroSubtitle: "أنشئ حساب الطالب الخاص بك في مسار لاستعراض رحلات الحافلات الجامعية المتاحة، حجز مقاعدك، وإدارة تذاكرك الرقمية في مكان واحد.",
          feature1: "حجز سهل للحافلات",
          feature2: "جداول رحلات منظمة",
          feature3: "تذاكر رقمية برمز QR",
          formTitle: "إنشاء حساب طالب",
          formSubtitle: "أنشئ حسابك لاستعراض رحلات الحافلات الجامعية وحجز التذاكر.",
          fullNameLabel: "الاسم الكامل",
          fullNamePlaceholder: "أدخل اسمك الكامل",
          fullNameError: "يرجى إدخال اسمك الكامل.",
          emailLabel: "البريد الإلكتروني",
          emailPlaceholder: "name@example.com",
          emailError: "يرجى إدخال بريد إلكتروني صحيح.",
          universityLabel: "الجامعة",
          universityPlaceholder: "أدخل اسم جامعتك",
          universityError: "يرجى إدخال اسم جامعتك.",
          passwordLabel: "كلمة المرور",
          passwordPlaceholder: "أنشئ كلمة مرور",
          passwordError: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.",
          confirmPasswordLabel: "تأكيد كلمة المرور",
          confirmPasswordPlaceholder: "أعد إدخال كلمة المرور",
          confirmPasswordError: "كلمتا المرور غير متطابقتين.",
          termsPrefix: "أوافق على",
          privacyPolicyLink: "سياسة الخصوصية",
          termsAnd: "و",
          termsOfUseLink: "شروط الاستخدام",
          termsSuffix: ".",
          termsError: "يرجى الموافقة على سياسة الخصوصية وشروط الاستخدام للمتابعة.",
          createAccountBtn: "إنشاء حساب",
          alreadyHaveAccount: "لديك حساب بالفعل؟",
          signInLink: "تسجيل الدخول",
          footerCopy: "© 2026 مسار (MASAR). منصة حجز وإدارة تذاكر حافلات الجامعة.",
          privacyLink: "سياسة الخصوصية",
          helpLink: "الدعم",
          toggleLabel: "English",
          successMsg: "تم قبول النموذج التجريبي. لم يتم إنشاء حساب حقيقي. يمكنك الانتقال إلى تسجيل الدخول."
        }
      };

      let currentLang = "en";
      const htmlEl = document.documentElement;
      const langToggleBtn = document.getElementById("langToggleBtn");
      const langToggleLabel = document.getElementById("langToggleLabel");

      const fullNameInput = document.getElementById("fullNameInput");
      const fullNameError = document.getElementById("fullNameError");
      const emailInput = document.getElementById("emailInput");
      const emailError = document.getElementById("emailError");
      const universityInput = document.getElementById("universityInput");
      const universityError = document.getElementById("universityError");
      const passwordInput = document.getElementById("passwordInput");
      const passwordError = document.getElementById("passwordError");
      const confirmPasswordInput = document.getElementById("confirmPasswordInput");
      const confirmPasswordError = document.getElementById("confirmPasswordError");
      const termsCheckbox = document.getElementById("termsCheckbox");
      const termsError = document.getElementById("termsError");

      const togglePasswordBtn = document.getElementById("togglePasswordBtn");
      const togglePasswordIcon = document.getElementById("togglePasswordIcon");
      const toggleConfirmPasswordBtn = document.getElementById("toggleConfirmPasswordBtn");
      const toggleConfirmPasswordIcon = document.getElementById("toggleConfirmPasswordIcon");

      const authAlert = document.getElementById("authAlert");
      const authAlertText = document.getElementById("authAlertText");
      const signUpForm = document.getElementById("signUpForm");

      function applyLanguage(lang) {
        syncLanguage(lang);
        currentLang = lang;
        const dict = translations[lang];
        htmlEl.setAttribute("lang", lang);
        htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
        langToggleLabel.textContent = dict.toggleLabel;

        document.querySelectorAll("[data-i18n]").forEach((el) => {
          const key = el.getAttribute("data-i18n");
          if (dict[key] !== undefined) el.textContent = dict[key];
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
          const key = el.getAttribute("data-i18n-placeholder");
          if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
        });
      }

      listen(langToggleBtn, "click", () => {
        applyLanguage(currentLang === "en" ? "ar" : "en");
      });

      function wirePasswordToggle(btn, input, icon) {
        listen(btn, "click", () => {
          const isPassword = input.getAttribute("type") === "password";
          input.setAttribute("type", isPassword ? "text" : "password");
          icon.textContent = isPassword ? "visibility_off" : "visibility";
          btn.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
        });
      }

      wirePasswordToggle(togglePasswordBtn, passwordInput, togglePasswordIcon);
      wirePasswordToggle(toggleConfirmPasswordBtn, confirmPasswordInput, toggleConfirmPasswordIcon);

      listen(signUpForm, "submit", (e) => {
        e.preventDefault();
        let valid = true;

        if (!fullNameInput.value.trim()) {
          fullNameError.hidden = false;
          fullNameInput.setAttribute("aria-invalid", "true");
          valid = false;
        } else {
          fullNameError.hidden = true;
          fullNameInput.removeAttribute("aria-invalid");
        }

        const emailVal = emailInput.value.trim();
        if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
          emailError.hidden = false;
          emailInput.setAttribute("aria-invalid", "true");
          valid = false;
        } else {
          emailError.hidden = true;
          emailInput.removeAttribute("aria-invalid");
        }

        if (!universityInput.value.trim()) {
          universityError.hidden = false;
          universityInput.setAttribute("aria-invalid", "true");
          valid = false;
        } else {
          universityError.hidden = true;
          universityInput.removeAttribute("aria-invalid");
        }

        if (passwordInput.value.length < 8) {
          passwordError.hidden = false;
          passwordInput.setAttribute("aria-invalid", "true");
          valid = false;
        } else {
          passwordError.hidden = true;
          passwordInput.removeAttribute("aria-invalid");
        }

        if (!confirmPasswordInput.value || confirmPasswordInput.value !== passwordInput.value) {
          confirmPasswordError.hidden = false;
          confirmPasswordInput.setAttribute("aria-invalid", "true");
          valid = false;
        } else {
          confirmPasswordError.hidden = true;
          confirmPasswordInput.removeAttribute("aria-invalid");
        }

        if (!termsCheckbox.checked) {
          termsError.hidden = false;
          termsCheckbox.setAttribute("aria-invalid", "true");
          valid = false;
        } else {
          termsError.hidden = true;
          termsCheckbox.removeAttribute("aria-invalid");
        }

        if (valid) {
          authAlertText.textContent = translations[currentLang].successMsg;
          authAlert.hidden = false;
        } else {
          authAlert.hidden = true;
        }
      });
    
  applyLanguage(getLanguage());

}
