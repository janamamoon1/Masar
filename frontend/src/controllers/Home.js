// Scoped preview interactions migrated from the provided Stitch export.
// API-backed behavior belongs in services; this controller is only the UI demo.
export default function init({ document, listen, setTimeout, setInterval, clearTimeout, clearInterval, syncLanguage, getLanguage, syncRole, getRole, sessionStorage }) {

      const translations = {
        en: {
          operatorPreview: "Operator portal preview",
          brandName: "MASAR",
          brandTagline: "University Bus Portal",
          navHome: "Home",
          navHowItWorks: "How It Works",
          navFaq: "FAQ",
          navAbout: "About Us",
          navContact: "Contact Us",
          navSignIn: "Sign In",
          navSignUp: "Sign Up",
          heroBadge: "University Bus Ticket Booking",
          heroTitle: "Your University Journey Starts with MASAR",
          heroSubtitle: "Discover a simpler way to arrange your university transportation. Explore available bus trips, book your seat, and manage your tickets in one place.",
          heroCtaPrimary: "Get Started",
          heroCtaSecondary: "How It Works",
          whyBadge: "Platform Highlights",
          whyTitle: "Why Choose MASAR?",
          whySubtitle: "Built specifically for university students to make daily campus bus travel organized, predictable, and easy to manage.",
          feature1Title: "Easy Bus Booking",
          feature1Desc: "Browse available university bus trips and reserve your seat in just a few simple steps from any device.",
          feature2Title: "Organized Trip Schedules",
          feature2Desc: "View clear departure times, campus pickup points, and route details so you can plan your classes with confidence.",
          feature3Title: "Digital QR Tickets",
          feature3Desc: "Access your confirmed bus tickets instantly as digital QR codes ready to scan when boarding.",
          howBadge: "Simple 4-Step Process",
          howTitle: "How It Works",
          howSubtitle: "From finding your route to boarding your university bus, every step is designed to be quick and clear.",
          step1Tag: "Step 1",
          step1Title: "Explore Available Trips",
          step1Desc: "Browse scheduled university bus routes, departure times, and available seats.",
          step2Tag: "Step 2",
          step2Title: "Book Your Seat",
          step2Desc: "Select the trip that fits your university schedule and reserve your seat.",
          step3Tag: "Step 3",
          step3Title: "Complete Your Payment",
          step3Desc: "Confirm your booking with a clear and straightforward checkout process.",
          step4Tag: "Step 4",
          step4Title: "Get Your Digital QR Ticket",
          step4Desc: "Receive your digital QR ticket immediately in your account for smooth boarding.",
          faqBadge: "Common Questions",
          faqTitle: "Frequently Asked Questions",
          faqSubtitle: "Everything you need to know about browsing bus trips, booking seats, payments, and digital QR tickets.",
          faqQ1: "How do I browse available university bus trips on MASAR?",
          faqA1: "Sign in or create a student account to view all available bus routes, departure schedules, pickup locations, and remaining seats for your university.",
          faqQ2: "How do I book a seat on a bus trip?",
          faqA2: "Choose your preferred trip from the organized schedule, select your seat, and proceed to complete your booking confirmation.",
          faqQ3: "How does payment work for bus tickets?",
          faqA3: "After selecting your trip and seat, you can complete your payment directly during checkout to confirm your reservation right away.",
          faqQ4: "How do I receive and use my digital QR ticket?",
          faqA4: "Once payment is completed, your digital QR ticket is generated immediately in your MASAR account. Simply show the QR code when boarding the university bus.",
          faqQ5: "Can I manage all my bus tickets in one place?",
          faqA5: "Yes. Your MASAR account keeps your upcoming trips, schedules, and active digital QR tickets organized in one place for easy access.",
          footerDesc: "A dedicated university bus ticket booking and management web platform helping students explore schedules, reserve seats, and travel with digital QR tickets.",
          footerNavTitle: "Navigation",
          footerInfoTitle: "Information & Legal",
          privacyPolicyLink: "Privacy Policy",
          termsOfUseLink: "Terms of Use",
          footerCopy: "© 2026 MASAR. University Bus Ticket Booking & Management.",
          footerEmail: "support@masar-bus.edu",
          toggleLabel: "العربية"
        },
        ar: {
          operatorPreview: "معاينة بوابة المشغّل",
          brandName: "مسار | MASAR",
          brandTagline: "بوابة حافلات الجامعة",
          navHome: "الرئيسية",
          navHowItWorks: "كيف يعمل",
          navFaq: "الأسئلة الشائعة",
          navAbout: "من نحن",
          navContact: "تواصل معنا",
          navSignIn: "تسجيل الدخول",
          navSignUp: "إنشاء حساب",
          heroBadge: "حجز وإدارة تذاكر حافلات الجامعة",
          heroTitle: "رحلتك الجامعية تبدأ مع مسار",
          heroSubtitle: "اكتشف طريقة أسهل لتنظيم تنقلاتك الجامعية. استعرض رحلات الحافلات المتاحة، احجز مقعدك، وأدر تذاكرك في مكان واحد.",
          heroCtaPrimary: "ابدأ الآن",
          heroCtaSecondary: "كيف يعمل",
          whyBadge: "مميزات المنصة",
          whyTitle: "لماذا تختار مسار؟",
          whySubtitle: "منصة مصممة لطلبة الجامعات لجعل التنقل اليومي بالحافلات الجامعية منظماً وواضحاً وسهل الإدارة.",
          feature1Title: "حجز سهل للحافلات",
          feature1Desc: "استعرض رحلات الحافلات الجامعية المتاحة واحجز مقعدك في خطوات بسيطة من أي جهاز.",
          feature2Title: "جداول رحلات منظمة",
          feature2Desc: "اطلع على مواعيد الانطلاق ونقاط التجمع وتفاصيل المسارات لتخطيط يومك الجامعي بثقة.",
          feature3Title: "تذاكر رقمية برمز QR",
          feature3Desc: "احصل على تذاكر الحافلة المؤكدة فوراً كرموز QR رقمية جاهزة للمسح عند الصعود.",
          howBadge: "أربع خطوات بسيطة",
          howTitle: "كيف يعمل مسار",
          howSubtitle: "من استعراض المسار وحتى الصعود إلى الحافلة الجامعية، كل خطوة مصممة لتكون سريعة وواضحة.",
          step1Tag: "الخطوة 1",
          step1Title: "استعرض الرحلات المتاحة",
          step1Desc: "تصفح مسارات الحافلات الجامعية المجدولة، مواعيد الانطلاق، والمقاعد المتاحة.",
          step2Tag: "الخطوة 2",
          step2Title: "احجز مقعدك",
          step2Desc: "اختر الرحلة التي تناسب جدولك الجامعي واحجز مقعدك بسهولة.",
          step3Tag: "الخطوة 3",
          step3Title: "أتمم عملية الدفع",
          step3Desc: "أكد حجزك من خلال خطوة دفع واضحة ومباشرة.",
          step4Tag: "الخطوة 4",
          step4Title: "احصل على تذكرة QR الرقمية",
          step4Desc: "استلم تذكرة QR الرقمية الخاصة بك فوراً في حسابك لصعود ميسر إلى الحافلة.",
          faqBadge: "الأسئلة المتكررة",
          faqTitle: "الأسئلة الشائعة",
          faqSubtitle: "كل ما تحتاج معرفته حول استعراض رحلات الحافلات، حجز المقاعد، الدفع، وتذاكر QR الرقمية.",
          faqQ1: "كيف يمكنني استعراض رحلات الحافلات الجامعية المتاحة في مسار؟",
          faqA1: "سجّل الدخول أو أنشئ حساب طالب للاطلاع على جميع مسارات الحافلات المتاحة، جداول الانطلاق، نقاط التجمع، والمقاعد المتبقية لجامعتك.",
          faqQ2: "كيف أحجز مقعداً في رحلة حافلة؟",
          faqA2: "اختر الرحلة المناسبة من الجدول المنظم، حدد مقعدك، ثم تابع لتأكيد الحجز.",
          faqQ3: "كيف تتم عملية الدفع لتذاكر الحافلات؟",
          faqA3: "بعد اختيار الرحلة والمقعد، يمكنك إتمام الدفع مباشرة عند التأكيد لتثبيت حجزك فوراً.",
          faqQ4: "كيف أستلم تذكرة QR الرقمية وأستخدمها؟",
          faqA4: "بمجرد إتمام الدفع، يتم إصدار تذكرة QR الرقمية فوراً في حسابك على مسار، ويمكنك إبرازها عند صعود الحافلة الجامعية.",
          faqQ5: "هل يمكنني إدارة جميع تذاكر الحافلات في مكان واحد؟",
          faqA5: "نعم، يحتفظ حسابك في مسار بجميع رحلاتك القادمة، جداولها، وتذاكر QR الرقمية النشطة في مكان واحد لسهولة الوصول.",
          footerDesc: "منصة ويب متخصصة في حجز وإدارة تذاكر حافلات الجامعة، تساعد الطلبة على استعراض الجداول، حجز المقاعد، والتنقل بتذاكر QR الرقمية.",
          footerNavTitle: "روابط التنقل",
          footerInfoTitle: "معلومات وسياسات",
          privacyPolicyLink: "سياسة الخصوصية",
          termsOfUseLink: "شروط الاستخدام",
          footerCopy: "© 2026 مسار (MASAR). منصة حجز وإدارة تذاكر حافلات الجامعة.",
          footerEmail: "support@masar-bus.edu",
          toggleLabel: "English"
        }
      };

      let currentLang = "en";
      const htmlEl = document.documentElement;
      const langToggleBtn = document.getElementById("langToggleBtn");
      const langToggleLabel = document.getElementById("langToggleLabel");
      const mobileMenuBtn = document.getElementById("mobileMenuBtn");
      const mobileMenuIcon = document.getElementById("mobileMenuIcon");
      const mobileNavDrawer = document.getElementById("mobileNavDrawer");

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

      mobileNavDrawer.querySelectorAll("a[href^='#']").forEach((link) => {
        listen(link, "click", () => {
          mobileNavDrawer.hidden = true;
          mobileMenuBtn.setAttribute("aria-expanded", "false");
          mobileMenuIcon.textContent = "menu";
        });
      });

      // FAQ Accordion
      const faqItems = document.querySelectorAll(".faq-item");
      faqItems.forEach((item) => {
        const trigger = item.querySelector(".faq-trigger");
        const panel = item.querySelector(".faq-panel");
        const icon = item.querySelector(".faq-icon");

        listen(trigger, "click", () => {
          const isExpanded = trigger.getAttribute("aria-expanded") === "true";

          // Collapse all others for clean single-open accordion behavior
          faqItems.forEach((other) => {
            const oTrigger = other.querySelector(".faq-trigger");
            const oPanel = other.querySelector(".faq-panel");
            const oIcon = other.querySelector(".faq-icon");
            oTrigger.setAttribute("aria-expanded", "false");
            oPanel.hidden = true;
            oIcon.classList.remove("rotate-180");
            other.classList.remove("border-light-purple-border");
            other.classList.add("border-light-outline-variant");
          });

          if (!isExpanded) {
            trigger.setAttribute("aria-expanded", "true");
            panel.hidden = false;
            icon.classList.add("rotate-180");
            item.classList.remove("border-light-outline-variant");
            item.classList.add("border-light-purple-border");
          }
        });
      });
    
  applyLanguage(getLanguage());

}
