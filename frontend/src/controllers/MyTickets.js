// Scoped preview interactions migrated from the provided Stitch export.
// API-backed behavior belongs in services; this controller is only the UI demo.
export default function init({ document, listen, setTimeout, setInterval, clearTimeout, clearInterval, syncLanguage, getLanguage, syncRole, getRole, sessionStorage }) {

      const translations = {
        en: {
          brandName: "MASAR",
          brandTagline: "University Bus Portal",
          navDashboard: "Dashboard",
          navBrowseTrips: "Browse Trips",
          navMyTickets: "My Tickets",
          navBookingHistory: "Booking History",
          navMyProfile: "My Profile",
          navNotifications: "Notifications",
          signOut: "Sign Out",
          topBarTitle: "My Tickets",
          studentNamePlaceholder: "[Student Name]",
          toggleLabel: "العربية",
          pageTitle: "My Tickets",
          pageSubtitle: "View and manage all your university bus tickets in one place.",
          filterAll: "All Tickets",
          statusValid: "Valid",
          statusUsed: "Used",
          statusCancelled: "Cancelled",
          statusExpired: "Expired",
          directionOutbound: "Outbound",
          directionReturn: "Return",
          routeLabel: "Bus Route",
          dateTimeLabel: "Date & Departure",
          priceLabel: "Ticket Price",
          samplePrice: "[Ticket Price]",
          sampleDepLoc: "[Departure Location]",
          sampleArrLoc: "[Arrival Location]",
          ticket1Id: "[Ticket ID Placeholder A]",
          ticket2Id: "[Ticket ID Placeholder B]",
          ticket3Id: "[Ticket ID Placeholder C]",
          ticket4Id: "[Ticket ID Placeholder D]",
          ticket1Univ: "[University Campus Placeholder]",
          ticket1Route: "[Route Name A]",
          ticket2Route: "[Route Name B]",
          ticket3Route: "[Route Name C]",
          ticket4Route: "[Route Name D]",
          ticket1DateTime: "[Travel Date] · [Departure Time]",
          viewTicketBtn: "View Ticket",
          emptyTitle: "No Tickets Yet",
          emptyDesc: "Your purchased university bus tickets will appear here.",
          browseTripsBtn: "Browse Trips",
          visualTitle: "Organized Digital Passes",
          visualDesc: "Each outbound and return journey has its own separate digital ticket and unique QR code. Once scanned by an operator, a ticket becomes Used and cannot be reused.",
          footerCopy: "© 2026 MASAR. University Bus Ticket Booking & Management.",
          privacyLink: "Privacy Policy",
          helpLink: "Support"
        },
        ar: {
          brandName: "مسار | MASAR",
          brandTagline: "بوابة حافلات الجامعة",
          navDashboard: "لوحة التحكم",
          navBrowseTrips: "استعراض الرحلات",
          navMyTickets: "تذاكري",
          navBookingHistory: "سجل الحجوزات",
          navMyProfile: "ملفي الشخصي",
          navNotifications: "الإشعارات",
          signOut: "تسجيل الخروج",
          topBarTitle: "تذاكري",
          studentNamePlaceholder: "[اسم الطالب]",
          toggleLabel: "English",
          pageTitle: "تذاكري",
          pageSubtitle: "استعرض وأدر جميع تذاكر حافلاتك الجامعية في مكان واحد.",
          filterAll: "جميع التذاكر",
          statusValid: "صالحة",
          statusUsed: "مستخدمة",
          statusCancelled: "ملغاة",
          statusExpired: "منتهية الصلاحية",
          directionOutbound: "ذهاب",
          directionReturn: "عودة",
          routeLabel: "مسار الحافلة",
          dateTimeLabel: "التاريخ والمغادرة",
          priceLabel: "سعر التذكرة",
          samplePrice: "[سعر التذكرة]",
          sampleDepLoc: "[نقطة الانطلاق]",
          sampleArrLoc: "[وجهة الوصول]",
          ticket1Id: "[رقم التذكرة التجريبي أ]",
          ticket2Id: "[رقم التذكرة التجريبي ب]",
          ticket3Id: "[رقم التذكرة التجريبي ج]",
          ticket4Id: "[رقم التذكرة التجريبي د]",
          ticket1Univ: "[وجهة الحرم الجامعي - نص تجريبي]",
          ticket1Route: "[اسم المسار التجريبي أ]",
          ticket2Route: "[اسم المسار التجريبي ب]",
          ticket3Route: "[اسم المسار التجريبي ج]",
          ticket4Route: "[اسم المسار التجريبي د]",
          ticket1DateTime: "[تاريخ الرحلة] · [وقت المغادرة]",
          viewTicketBtn: "عرض التذكرة",
          emptyTitle: "لا توجد تذاكر بعد",
          emptyDesc: "ستظهر تذاكر حافلات الجامعة التي قمت بشرائها هنا.",
          browseTripsBtn: "استعراض الرحلات",
          visualTitle: "تذاكر رقمية منظمة",
          visualDesc: "تحتوي كل رحلة ذهاب وعودة على تذكرة رقمية مستقلة ورمز QR فريد. بمجرد مسح التذكرة من قبل المشغّل، تصبح مستخدمة ولا يمكن استخدامها مرة أخرى.",
          footerCopy: "© 2026 مسار (MASAR). منصة حجز وإدارة تذاكر حافلات الجامعة.",
          privacyLink: "سياسة الخصوصية",
          helpLink: "الدعم"
        }
      };

      let currentLang = "en";
      let currentFilter = "all";

      const htmlEl = document.documentElement;
      const langToggleBtn = document.getElementById("langToggleBtn");
      const langToggleLabel = document.getElementById("langToggleLabel");
      const mobileMenuBtn = document.getElementById("mobileMenuBtn");
      const mobileMenuIcon = document.getElementById("mobileMenuIcon");
      const mobileNavDrawer = document.getElementById("mobileNavDrawer");
      const profileMenuBtn = document.getElementById("profileMenuBtn");
      const profileMenuDropdown = document.getElementById("profileMenuDropdown");
      const ticketsListContainer = document.getElementById("ticketsListContainer");
      const emptyTicketsState = document.getElementById("emptyTicketsState");

      function applyFilter(filter) {
        currentFilter = filter;
        document.querySelectorAll(".filter-tab-btn").forEach((btn) => {
          const isActive = btn.getAttribute("data-filter") === filter;
          btn.setAttribute("aria-pressed", String(isActive));
          btn.className = isActive
            ? "filter-tab-btn px-gutter-md py-1.5 rounded-full text-label-lg bg-light-purple text-light-on-purple transition-colors whitespace-nowrap"
            : "filter-tab-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap";
        });

        let visibleCount = 0;
        document.querySelectorAll(".ticket-item-card").forEach((card) => {
          const status = card.getAttribute("data-ticket-status");
          const show = filter === "all" || status === filter;
          card.hidden = !show;
          if (show) visibleCount += 1;
        });

        ticketsListContainer.hidden = visibleCount === 0;
        emptyTicketsState.hidden = visibleCount > 0;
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

      listen(profileMenuBtn, "click", () => {
        const isOpen = !profileMenuDropdown.hidden;
        profileMenuDropdown.hidden = isOpen;
        profileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
      });

      document.querySelectorAll(".filter-tab-btn").forEach((btn) => {
        listen(btn, "click", () => {
          applyFilter(btn.getAttribute("data-filter"));
        });
      });

      document.querySelectorAll(".view-ticket-link").forEach((link) => {
        listen(link, "click", () => {
          const card = link.closest(".ticket-item-card");
          if (!card) return;
          const payload = {
            reference: card.getAttribute("data-ticket-id"),
            status: card.getAttribute("data-ticket-status"),
            direction: card.getAttribute("data-ticket-direction") || "outbound",
            university: card.getAttribute("data-ticket-univ"),
            route: card.getAttribute("data-ticket-route"),
            date: card.getAttribute("data-ticket-date"),
            depTime: card.getAttribute("data-ticket-time"),
            depLoc: card.getAttribute("data-ticket-dep"),
            arrLoc: card.getAttribute("data-ticket-arr"),
            price: card.getAttribute("data-ticket-price"),
            lang: currentLang
          };
          try {
            sessionStorage.setItem("masarSelectedTrip", JSON.stringify(payload));
          } catch (_) {}
        });
      });
    
  applyLanguage(getLanguage());

}
