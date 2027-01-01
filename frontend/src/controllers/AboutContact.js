// Scoped preview interactions migrated from the provided Stitch export.
// API-backed behavior belongs in services; this controller is only the UI demo.
export default function init({ document, listen, setTimeout, setInterval, clearTimeout, clearInterval, syncLanguage, getLanguage, syncRole, getRole, sessionStorage }) {

      const translations = {
        en: {
          brandName: "MASAR",
          brandTagline: "University Bus Portal",
          navHome: "Home",
          navHowItWorks: "How It Works",
          navFaq: "FAQ",
          navAbout: "About Us",
          navContact: "Contact Us",
          navSignIn: "Sign In",
          navSignUp: "Sign Up",
          toggleLabel: "العربية",
          aboutBadge: "University Bus Platform",
          aboutTitle: "About MASAR",
          aboutIntro: "MASAR is a dedicated university bus ticket booking and management web platform designed to help students explore available bus trips, book their seats, and manage their digital QR tickets in one organized place.",
          missionTitle: "Our Mission",
          missionDesc: "Making university transportation booking easier and more organized for students through clear schedules and streamlined seat reservations.",
          visionTitle: "Our Vision",
          visionDesc: "Providing a convenient and reliable digital experience for university transportation with accessible digital QR ticketing.",
          contactBadge: "Contact MASAR",
          contactTitle: "Get in Touch",
          contactSubtitle: "Have a question about university bus trips, seat reservations, or digital QR tickets? Send a message to the MASAR team using the form or official channels below.",
          infoEmailLabel: "Official Email",
          infoEmailValue: "[Official Email Placeholder]",
          infoPhoneLabel: "Phone Number",
          infoPhoneValue: "[Official Phone Number Placeholder]",
          infoLocationLabel: "Location",
          infoLocationValue: "[Official Location Placeholder]",
          formTitle: "Send Us a Message",
          formSubtitle: "Fill out your details below and we will review your inquiry.",
          fullNameLabel: "Full Name",
          fullNamePlaceholder: "Enter your full name",
          fullNameError: "Please enter your full name.",
          emailLabel: "Email Address",
          emailPlaceholder: "name@example.com",
          emailError: "Please enter a valid email address.",
          subjectLabel: "Subject",
          subjectPlaceholder: "How can we help you?",
          subjectError: "Please enter a subject.",
          messageLabel: "Message",
          messagePlaceholder: "Write your message here...",
          messageError: "Please enter your message.",
          sendBtn: "Send Message",
          successMsg: "Demo form accepted. No message was sent.",
          footerDesc: "A dedicated university bus ticket booking and management web platform helping students explore schedules, reserve seats, and travel with digital QR tickets.",
          footerNavTitle: "Navigation",
          footerInfoTitle: "Information & Legal",
          privacyPolicyLink: "Privacy Policy",
          termsOfUseLink: "Terms of Use",
          footerCopy: "© 2026 MASAR. University Bus Ticket Booking & Management.",
          footerContactPlaceholder: "[Official Support Contact Placeholder]"
        },
        ar: {
          brandName: "مسار | MASAR",
          brandTagline: "بوابة حافلات الجامعة",
          navHome: "الرئيسية",
          navHowItWorks: "كيف يعمل",
          navFaq: "الأسئلة الشائعة",
          navAbout: "من نحن",
          navContact: "تواصل معنا",
          navSignIn: "تسجيل الدخول",
          navSignUp: "إنشاء حساب",
          toggleLabel: "English",
          aboutBadge: "منصة حافلات الجامعة",
          aboutTitle: "عن مسار",
          aboutIntro: "مسار هي منصة ويب متخصصة في حجز وإدارة تذاكر حافلات الجامعة، مصممة لمساعدة الطلبة على استعراض رحلات الحافلات المتاحة، حجز مقاعدهم، وإدارة تذاكر QR الرقمية في مكان واحد منظم.",
          missionTitle: "رسالتنا",
          missionDesc: "جعل حجز المواصلات الجامعية أسهل وأكثر تنظيماً للطلبة من خلال جداول واضحة وحجز مقاعد ميسّر.",
          visionTitle: "رؤيتنا",
          visionDesc: "تقديم تجربة رقمية مريحة وموثوقة للنقل الجامعي مع تذاكر QR رقمية سهلة الوصول.",
          contactBadge: "تواصل مع مسار",
          contactTitle: "تواصل معنا",
          contactSubtitle: "هل لديك استفسار حول رحلات الحافلات الجامعية أو حجز المقاعد أو تذاكر QR الرقمية؟ أرسل رسالة إلى فريق مسار عبر النموذج أو القنوات الرسمية أدناه.",
          infoEmailLabel: "البريد الإلكتروني الرسمي",
          infoEmailValue: "[البريد الإلكتروني الرسمي - نص قابل للتعديل]",
          infoPhoneLabel: "رقم الهاتف",
          infoPhoneValue: "[رقم الهاتف الرسمي - نص قابل للتعديل]",
          infoLocationLabel: "الموقع",
          infoLocationValue: "[الموقع الرسمي - نص قابل للتعديل]",
          formTitle: "أرسل لنا رسالة",
          formSubtitle: "أدخل بياناتك أدناه وسنقوم بمراجعة استفسارك.",
          fullNameLabel: "الاسم الكامل",
          fullNamePlaceholder: "أدخل اسمك الكامل",
          fullNameError: "يرجى إدخال اسمك الكامل.",
          emailLabel: "البريد الإلكتروني",
          emailPlaceholder: "name@example.com",
          emailError: "يرجى إدخال بريد إلكتروني صحيح.",
          subjectLabel: "الموضوع",
          subjectPlaceholder: "كيف يمكننا مساعدتك؟",
          subjectError: "يرجى إدخال موضوع الرسالة.",
          messageLabel: "الرسالة",
          messagePlaceholder: "اكتب رسالتك هنا...",
          messageError: "يرجى كتابة رسالتك.",
          sendBtn: "إرسال الرسالة",
          successMsg: "تم قبول النموذج التجريبي. لم يتم إرسال الرسالة.",
          footerDesc: "منصة ويب متخصصة في حجز وإدارة تذاكر حافلات الجامعة، تساعد الطلبة على استعراض الجداول، حجز المقاعد، والتنقل بتذاكر QR الرقمية.",
          footerNavTitle: "روابط التنقل",
          footerInfoTitle: "معلومات وسياسات",
          privacyPolicyLink: "سياسة الخصوصية",
          termsOfUseLink: "شروط الاستخدام",
          footerCopy: "© 2026 مسار (MASAR). منصة حجز وإدارة تذاكر حافلات الجامعة.",
          footerContactPlaceholder: "[بيانات الدعم الرسمية - نص قابل للتعديل]"
        }
      };

      let currentLang = "en";
      const htmlEl = document.documentElement;
      const langToggleBtn = document.getElementById("langToggleBtn");
      const langToggleLabel = document.getElementById("langToggleLabel");
      const mobileMenuBtn = document.getElementById("mobileMenuBtn");
      const mobileMenuIcon = document.getElementById("mobileMenuIcon");
      const mobileNavDrawer = document.getElementById("mobileNavDrawer");

      const contactForm = document.getElementById("contactForm");
      const fullNameInput = document.getElementById("fullNameInput");
      const fullNameError = document.getElementById("fullNameError");
      const emailInput = document.getElementById("emailInput");
      const emailError = document.getElementById("emailError");
      const subjectInput = document.getElementById("subjectInput");
      const subjectError = document.getElementById("subjectError");
      const messageInput = document.getElementById("messageInput");
      const messageError = document.getElementById("messageError");
      const contactAlert = document.getElementById("contactAlert");
      const contactAlertText = document.getElementById("contactAlertText");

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

      listen(mobileMenuBtn, "click", () => {
        const isOpen = !mobileNavDrawer.hidden;
        mobileNavDrawer.hidden = isOpen;
        mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
        mobileMenuIcon.textContent = isOpen ? "menu" : "close";
      });

      mobileNavDrawer.querySelectorAll("a").forEach((link) => {
        listen(link, "click", () => {
          mobileNavDrawer.hidden = true;
          mobileMenuBtn.setAttribute("aria-expanded", "false");
          mobileMenuIcon.textContent = "menu";
        });
      });

      listen(contactForm, "submit", (e) => {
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

        if (!subjectInput.value.trim()) {
          subjectError.hidden = false;
          subjectInput.setAttribute("aria-invalid", "true");
          valid = false;
        } else {
          subjectError.hidden = true;
          subjectInput.removeAttribute("aria-invalid");
        }

        if (!messageInput.value.trim()) {
          messageError.hidden = false;
          messageInput.setAttribute("aria-invalid", "true");
          valid = false;
        } else {
          messageError.hidden = true;
          messageInput.removeAttribute("aria-invalid");
        }

        if (valid) {
          contactAlertText.textContent = translations[currentLang].successMsg;
          contactAlert.hidden = false;
          contactForm.reset();
        } else {
          contactAlert.hidden = true;
        }
      });
    
  applyLanguage(getLanguage());

}
