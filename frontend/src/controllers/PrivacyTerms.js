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
          backToHome: "Back to Home",
          docStatusBadge: "Platform Policies & Student Guidelines",
          pageTitle: "Privacy Policy & Terms of Use",
          pageIntro: "Protecting student information and maintaining clear, fair rules for university bus booking are central to MASAR. Please review both policies below before creating an account or booking a trip.",
          jumpPrivacy: "Privacy Policy",
          jumpTerms: "Terms of Use",
          tocTitle: "Table of Contents",
          tocPrivacyHeading: "A. Privacy Policy",
          tocTermsHeading: "B. Terms of Use",
          tocReturnNote: "Reviewing policies before registering?",
          returnSignUp: "Return to Student Sign Up",
          sectionALabel: "Section A",
          privacyTitle: "Privacy Policy",
          sectionBLabel: "Section B",
          termsTitle: "Terms of Use",
          lastUpdatedLabel: "Effective Date: [Placeholder Date]",
          pp1Title: "1. Introduction",
          pp1Body: "At MASAR, we value your privacy and are committed to protecting your personal information. This policy explains what information we collect, how we use and protect it, and how you can exercise your rights.",
          pp2Title: "2. Information We Collect",
          pp2Body: "MASAR collects the following information to operate university bus bookings and digital ticketing:",
          pp2Item1: "Student full name and student number.",
          pp2Item2: "Email address.",
          pp2Item3: "University.",
          pp2Item4: "Selected route and outbound/return travel times.",
          pp2Item5: "Booking information.",
          pp2Item6: "Bus and trip information.",
          pp2Item7: "Digital ticket information.",
          pp2Item8: "Payment and booking status.",
          pp3Title: "3. How We Use Your Information",
          pp3Body: "We use your information strictly to deliver and support MASAR university bus services, including:",
          pp3Item1: "Creating and managing student accounts.",
          pp3Item2: "Processing and managing bus trip bookings.",
          pp3Item3: "Issuing digital tickets and QR codes.",
          pp3Item4: "Verifying boarding by authorized bus operators.",
          pp3Item5: "Sending booking and trip notifications.",
          pp3Item6: "Supporting platform operations and administration.",
          pp3Item7: "Resolving technical or booking-related issues.",
          pp4Title: "4. Data Storage and Security",
          pp4Body: "Your information is stored in the MASAR database and protected with appropriate security measures, including password hashing rather than storing plain text passwords, along with regular system backups.",
          pp5Title: "5. Data Retention",
          pp5Body: "Student account, booking, and ticket records are intended to be retained permanently within the platform, protected by regular backups and security measures.",
          pp6Title: "6. Who Can Access Your Information",
          pp6Body: "Access to your information is role-based and limited to what is needed for each role:",
          pp6Item1: "Students: Can access and view their own account, bookings, and digital tickets.",
          pp6Item2: "Authorized Bus Operators: Can view passenger lists and verify digital QR tickets for trips assigned to them.",
          pp6Item3: "Authorized Administrators: Can access platform records to manage schedules, operations, and student support.",
          pp7Title: "7. Mock Payment Information",
          pp7Body: "During the first-month MVP trial, MASAR uses mock payment processing. No real money is collected, and no real bank card or banking details are requested or stored. Payment and booking statuses are recorded solely for testing and operational purposes.",
          pp8Title: "8. Digital Tickets and QR Codes",
          pp8Body: "A separate digital ticket and QR code are issued for each outbound and return trip. An authorized bus operator scans the QR code at boarding to verify the ticket and trip. Once successfully scanned, the ticket is marked as Used and cannot be scanned or used again.",
          pp9Title: "9. Student Rights",
          pp9Body: "As a MASAR student user, you have the right to:",
          pp9Item1: "View your personal and booking information in your account.",
          pp9Item2: "Request correction of any inaccurate personal information.",
          pp9Item3: "Contact MASAR with questions or concerns regarding your data.",
          pp10Title: "10. Contact Information",
          pp10Body: "For any questions about this Privacy Policy or your personal information, please reach out to Official MASAR Contact Email: [To be provided].",
          tu1Title: "1. Acceptance of Terms",
          tu1Body: "By creating a MASAR account or using the platform to browse university bus trips and book tickets, you agree to comply with these Terms of Use and the accompanying Privacy Policy.",
          tu2Title: "2. Student Accounts",
          tu2Body: "Students must provide accurate registration information and keep their login credentials confidential. Account passwords are securely stored using hashing, not as plain text. You are responsible for all booking activity conducted under your account.",
          tu3Title: "3. Booking & Trip Information",
          tu3Body: "Students can browse available university bus trips and book tickets through MASAR. All booking and trip information must be accurate and directly associated with the selected journey.",
          tu4Title: "4. Mock Payment",
          tu4Body: "During the first month of the MVP trial, MASAR uses Mock Payment only. No real money is collected, and no actual bank card or banking details are requested or stored. The system records payment and booking statuses for testing and operational purposes.",
          tu5Title: "5. Digital Tickets & QR Codes",
          tu5Body: "Each outbound and return journey has its own separate digital ticket and unique QR code. Students must present and use the correct digital ticket for the corresponding journey.",
          tu6Title: "6. QR Ticket Verification & Reuse",
          tu6Body: "An authorized bus operator scans the QR code at boarding to verify the ticket and trip information. QR tickets are valid for one successful boarding verification only. Once a ticket is successfully scanned and marked as Used, it cannot be scanned or used again.",
          tu7Title: "7. Booking Cancellation & Modification",
          tu7Body: "Students may cancel or modify a booking within 30 minutes of placing it, provided that the cancellation or modification takes place before the scheduled trip time.",
          tu8Title: "8. Acceptable Platform Use",
          tu8Item1: "Use MASAR solely for legitimate university bus trip browsing, booking, and digital ticket management.",
          tu8Item2: "Do not misuse the platform, attempt to manipulate bookings, or attempt to tamper with or reuse digital tickets or QR codes.",
          tu8Item3: "Do not interfere with or disrupt MASAR platform operations.",
          tu9Title: "9. Account Suspension",
          tu9Body: "MASAR reserves the right to temporarily suspend accounts in cases of misuse, violation of these Terms of Use, or unauthorized system activity.",
          tu10Title: "10. Changes to Terms",
          tu10Body: "These Terms of Use may be updated periodically to reflect operational or policy changes. Updated terms will be posted on this page with a revised effective date.",
          tu11Title: "11. Contact Information",
          tu11Body: "If you have questions about these Terms of Use, please reach out to Official MASAR Contact Email: [To be provided].",
          footerDesc: "A dedicated university bus ticket booking and management web platform helping students explore schedules, reserve seats, and travel with digital QR tickets.",
          footerNavTitle: "Navigation",
          footerInfoTitle: "Information & Legal",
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
          backToHome: "العودة إلى الرئيسية",
          docStatusBadge: "سياسات المنصة وإرشادات الطلبة",
          pageTitle: "سياسة الخصوصية وشروط الاستخدام",
          pageIntro: "تعد حماية بيانات الطلبة ووضع قواعد واضحة وعادلة لحجز الحافلات الجامعية من أولويات مسار. يرجى مراجعة كلتا الوثيقتين أدناه قبل إنشاء الحساب أو حجز رحلة.",
          jumpPrivacy: "سياسة الخصوصية",
          jumpTerms: "شروط الاستخدام",
          tocTitle: "جدول المحتويات",
          tocPrivacyHeading: "أ. سياسة الخصوصية",
          tocTermsHeading: "ب. شروط الاستخدام",
          tocReturnNote: "هل تراجع السياسات قبل التسجيل؟",
          returnSignUp: "العودة إلى إنشاء حساب طالب",
          sectionALabel: "القسم أ",
          privacyTitle: "سياسة الخصوصية",
          sectionBLabel: "القسم ب",
          termsTitle: "شروط الاستخدام",
          lastUpdatedLabel: "تاريخ السريان: [تاريخ قابل للتعديل]",
          pp1Title: "1. المقدمة",
          pp1Body: "في مسار، نقدر خصوصيتك ونلتزم بحماية معلوماتك الشخصية. توضح هذه السياسة المعلومات التي نجمعها، وكيف نستخدمها ونحميها، وكيف يمكنك ممارسة حقوقك.",
          pp2Title: "2. المعلومات التي نجمعها",
          pp2Body: "تجمع منصة مسار المعلومات التالية لتشغيل حجوزات الحافلات الجامعية والتذاكر الرقمية:",
          pp2Item1: "الاسم الكامل للطالب والرقم الجامعي.",
          pp2Item2: "عنوان البريد الإلكتروني.",
          pp2Item3: "الجامعة.",
          pp2Item4: "المسار المختار ومواعيد رحلتي الذهاب والعودة.",
          pp2Item5: "معلومات الحجز.",
          pp2Item6: "معلومات الحافلة والرحلة.",
          pp2Item7: "معلومات التذكرة الرقمية.",
          pp2Item8: "حالة الدفع والحجز.",
          pp3Title: "3. كيف نستخدم معلوماتك",
          pp3Body: "نستخدم معلوماتك حصرياً لتقديم ودعم خدمات حافلات الجامعة عبر مسار، بما في ذلك:",
          pp3Item1: "إنشاء وإدارة حسابات الطلبة.",
          pp3Item2: "معالجة وإدارة حجوزات رحلات الحافلات.",
          pp3Item3: "إصدار التذاكر الرقمية ورموز QR.",
          pp3Item4: "التحقق من الصعود من قبل مشغلي الحافلات المصرح لهم.",
          pp3Item5: "إرسال إشعارات الحجز والرحلات.",
          pp3Item6: "دعم عمليات المنصة وإدارتها.",
          pp3Item7: "حل المشكلات التقنية أو المتعلقة بالحجوزات.",
          pp4Title: "4. تخزين البيانات وأمنها",
          pp4Body: "يتم تخزين معلوماتك في قاعدة بيانات مسار وحمايتها بإجراءات أمنية مناسبة، تشمل تجزئة كلمات المرور (Hashing) بدلاً من تخزينها كنص عادي، إلى جانب النسخ الاحتياطي المنتظم للنظام.",
          pp5Title: "5. الاحتفاظ بالبيانات",
          pp5Body: "يُعتزم الاحتفاظ بسجلات حساب الطالب والحجوزات والتذاكر بشكل دائم ضمن المنصة، مع حمايتها بالنسخ الاحتياطي المنتظم والإجراءات الأمنية.",
          pp6Title: "6. من يمكنه الوصول إلى معلوماتك",
          pp6Body: "الوصول إلى معلوماتك مبني على الصلاحيات والأدوار ويقتصر على ما يلزم لكل دور:",
          pp6Item1: "الطلبة: يمكنهم الوصول إلى حسابهم وحجوزاتهم وتذاكرهم الرقمية وعرضها.",
          pp6Item2: "مشغلو الحافلات المصرح لهم: يمكنهم عرض قوائم الركاب والتحقق من تذاكر QR الرقمية للرحلات المخصصة لهم.",
          pp6Item3: "المديرون المصرح لهم: يمكنهم الوصول إلى سجلات المنصة لإدارة الجداول والعمليات ودعم الطلبة.",
          pp7Title: "7. معلومات الدفع التجريبي (Mock Payment)",
          pp7Body: "خلال فترة التجربة الأولية (MVP) للشهر الأول، تستخدم منصة مسار معالجة دفع تجريبية (Mock Payment). لا يتم تحصيل أي أموال حقيقية، ولا يتم طلب أو تخزين أي بيانات بطاقات بنكية أو حسابات مصرفية حقيقية. تُسجل حالات الدفع والحجز لأغراض الاختبار والتشغيل فقط.",
          pp8Title: "8. التذاكر الرقمية ورموز QR",
          pp8Body: "يتم إصدار تذكرة رقمية ورمز QR منفصلين لكل رحلة ذهاب ولكل رحلة عودة. يقوم مشغل الحافلة المصرح له بمسح رمز QR عند الصعود للتحقق من التذكرة والرحلة. وبمجرد مسحها بنجاح، تُسجل التذكرة كمستخدمة (Used) ولا يمكن مسحها أو استخدامها مرة أخرى.",
          pp9Title: "9. حقوق الطالب",
          pp9Body: "بصفتك طالباً مستخدماً لمنصة مسار، يحق لك:",
          pp9Item1: "الاطلاع على معلوماتك الشخصية ومعلومات حجوزاتك في حسابك.",
          pp9Item2: "طلب تصحيح أي معلومات شخصية غير دقيقة.",
          pp9Item3: "التواصل مع مسار لأي استفسارات أو مخاوف تتعلق ببياناتك.",
          pp10Title: "10. معلومات التواصل",
          pp10Body: "لأي استفسارات حول سياسة الخصوصية هذه أو معلوماتك الشخصية، يرجى التواصل عبر البريد الإلكتروني الرسمي لمسار: [سيتم تزويده لاحقاً].",
          tu1Title: "1. قبول الشروط",
          tu1Body: "بإنشاء حساب في مسار أو استخدام المنصة لاستعراض رحلات الحافلات الجامعية وحجز التذاكر، فإنك توافق على الالتزام بشروط الاستخدام هذه وسياسة الخصوصية المرفقة.",
          tu2Title: "2. حسابات الطلبة",
          tu2Body: "يجب على الطلبة تقديم معلومات تسجيل دقيقة والحفاظ على سرية بيانات الدخول الخاصة بهم. يتم تخزين كلمات المرور بشكل آمن باستخدام التجزئة (Hashing) وليس كنص عادي. أنت مسؤول عن جميع أنشطة الحجز التي تتم عبر حسابك.",
          tu3Title: "3. معلومات الحجز والرحلات",
          tu3Body: "يمكن للطلبة استعراض رحلات الحافلات الجامعية المتاحة وحجز التذاكر عبر مسار. يجب أن تكون جميع معلومات الحجز والرحلة دقيقة ومرتبطة مباشرة بالرحلة المختارة.",
          tu4Title: "4. الدفع التجريبي (Mock Payment)",
          tu4Body: "خلال الشهر الأول من فترة التجربة الأولية (MVP)، تستخدم منصة مسار الدفع التجريبي فقط (Mock Payment). لا يتم تحصيل أي أموال حقيقية، ولا يتم طلب أو تخزين أي بيانات بطاقات بنكية أو حسابات مصرفية حقيقية. يسجل النظام حالات الدفع والحجز لأغراض الاختبار والتشغيل فقط.",
          tu5Title: "5. التذاكر الرقمية ورموز QR",
          tu5Body: "لكل رحلة ذهاب ولكل رحلة عودة تذكرة رقمية منفصلة ورمز QR فريد خاص بها. يجب على الطلبة إبراز واستخدام التذكرة الرقمية الصحيحة للرحلة المقابلة.",
          tu6Title: "6. التحقق من تذاكر QR ومنع إعادة استخدامها",
          tu6Body: "يقوم مشغل الحافلة المصرح له بمسح رمز QR عند الصعود للتحقق من التذكرة ومعلومات الرحلة. تذاكر QR صالحة لعملية تحقق واحدة ناجحة عند الصعود فقط. وبمجرد مسح التذكرة بنجاح وتسجيلها كمستخدمة (Used)، لا يمكن مسحها أو استخدامها مرة أخرى.",
          tu7Title: "7. إلغاء وتعديل الحجز",
          tu7Body: "يمكن للطلبة إلغاء الحجز أو تعديله خلال 30 دقيقة من إجرائه، بشرط أن يتم الإلغاء أو التعديل قبل موعد الرحلة المجدول.",
          tu8Title: "8. الاستخدام المقبول للمنصة",
          tu8Item1: "استخدام مسار حصرياً لاستعراض رحلات الحافلات الجامعية وحجزها وإدارة التذاكر الرقمية بشكل نظامي.",
          tu8Item2: "عدم إساءة استخدام المنصة أو محاولة التلاعب بالحجوزات أو محاولة العبث بالتذاكر الرقمية أو رموز QR أو إعادة استخدامها.",
          tu8Item3: "عدم التدخل في عمل منصة مسار أو تعطيل عملياتها.",
          tu9Title: "9. تعليق الحساب",
          tu9Body: "تحتفظ مسار بالحق في تعليق الحسابات مؤقتاً في حالات إساءة الاستخدام أو مخالفة شروط الاستخدام هذه أو القيام بأنشطة غير مصرح بها في النظام.",
          tu10Title: "10. التعديلات على الشروط",
          tu10Body: "قد يتم تحديث شروط الاستخدام هذه دورياً لتعكس التغييرات التشغيلية أو التنظيمية، وسيتم نشر الشروط المحدثة في هذه الصفحة مع تاريخ سريان محدث.",
          tu11Title: "11. معلومات التواصل",
          tu11Body: "إذا كانت لديك أسئلة حول شروط الاستخدام هذه، يرجى التواصل عبر البريد الإلكتروني الرسمي لمسار: [سيتم تزويده لاحقاً].",
          footerDesc: "منصة ويب متخصصة في حجز وإدارة تذاكر حافلات الجامعة، تساعد الطلبة على استعراض الجداول، حجز المقاعد، والتنقل بتذاكر QR الرقمية.",
          footerNavTitle: "روابط التنقل",
          footerInfoTitle: "معلومات وسياسات",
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

      mobileNavDrawer.querySelectorAll("a").forEach((link) => {
        listen(link, "click", () => {
          mobileNavDrawer.hidden = true;
          mobileMenuBtn.setAttribute("aria-expanded", "false");
          mobileMenuIcon.textContent = "menu";
        });
      });
    
  applyLanguage(getLanguage());

}
