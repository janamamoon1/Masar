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
          signOut: "Sign Out",
          topBarTitle: "My Digital Ticket",
          studentNamePlaceholder: "[Student Name]",
          toggleLabel: "العربية",
          paymentSuccessBadge: "Payment Successful",
          pageTitle: "My Digital Ticket",
          pageSubtitle: "Your university bus ticket is ready. Present your QR code to the bus operator when boarding.",
          statusPreviewLabel: "Ticket Status",
          statusValid: "Valid",
          statusUsed: "Used",
          statusCancelled: "Cancelled",
          statusExpired: "Expired",
          ticketIdText: "Ticket ID: [Ticket ID Placeholder]",
          directionOutbound: "Outbound Trip",
          directionReturn: "Return Trip",
          studentLabel: "Student Name",
          univLabel: "University / Destination",
          sampleUniv: "[University Campus Placeholder]",
          routeLabel: "Bus Route",
          sampleRoute: "[Sample Route Name A]",
          dateLabel: "Travel Date",
          sampleDate: "[Travel Date Placeholder]",
          depTimeLabel: "Departure Time",
          sampleDepTime: "[Departure Time]",
          priceLabel: "Ticket Price",
          samplePrice: "[Ticket Price]",
          depLocLabel: "Departure Location",
          sampleDepLoc: "[Departure Location]",
          arrLocLabel: "Arrival Location",
          sampleArrLoc: "[Arrival Location]",
          qrInstructionTitle: "Show this QR code to the bus operator when boarding.",
          qrOneTimeNote: "Preview QR graphic only. Real ticket verification requires the backend; this code is not a valid travel ticket.",
          qrUsedNote: "This ticket has already been scanned and its status is Used. It cannot be accepted or validated again.",
          qrCancelledNote: "This ticket has been cancelled and is no longer valid for boarding.",
          qrExpiredNote: "This ticket has expired because the scheduled trip time has passed.",
          tokenPlaceholderLabel: "Verified Trip & Booking QR",
          backMyTicketsBtn: "Back to My Tickets",
          viewHistoryBtn: "View Booking History",
          visualTitle: "Single-Use Boarding Pass",
          visualDesc: "Outbound and return journeys each have their own separate ticket and QR Code, and each ticket is verified independently. Once scanned successfully, the ticket status changes to Used and a second scan cannot succeed.",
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
          signOut: "تسجيل الخروج",
          topBarTitle: "تذكرتي الرقمية",
          studentNamePlaceholder: "[اسم الطالب]",
          toggleLabel: "English",
          paymentSuccessBadge: "تم الدفع بنجاح",
          pageTitle: "تذكرتي الرقمية",
          pageSubtitle: "تذكرة حافلتك الجامعية جاهزة. اعرض رمز QR لسائق أو مشرف الحافلة عند الصعود.",
          statusPreviewLabel: "حالة التذكرة",
          statusValid: "صالحة",
          statusUsed: "مستخدمة",
          statusCancelled: "ملغاة",
          statusExpired: "منتهية الصلاحية",
          ticketIdText: "رقم التذكرة: [رقم التذكرة]",
          directionOutbound: "رحلة الذهاب",
          directionReturn: "رحلة العودة",
          studentLabel: "اسم الطالب",
          univLabel: "الجامعة / الوجهة",
          sampleUniv: "[وجهة الحرم الجامعي - نص تجريبي]",
          routeLabel: "مسار الحافلة",
          sampleRoute: "[اسم المسار التجريبي أ]",
          dateLabel: "تاريخ الرحلة",
          sampleDate: "[تاريخ الرحلة]",
          depTimeLabel: "وقت المغادرة",
          sampleDepTime: "[وقت المغادرة]",
          priceLabel: "سعر التذكرة",
          samplePrice: "[سعر التذكرة]",
          depLocLabel: "نقطة الانطلاق",
          sampleDepLoc: "[نقطة الانطلاق]",
          arrLocLabel: "وجهة الوصول",
          sampleArrLoc: "[وجهة الوصول]",
          qrInstructionTitle: "اعرض رمز QR هذا لمشرف الحافلة عند الصعود.",
          qrOneTimeNote: "رمز QR للمعاينة فقط، والتحقق الحقيقي يحتاج إلى الخادم. هذا الرمز ليس تذكرة سفر صالحة.",
          qrUsedNote: "تم مسح هذه التذكرة مسبقاً وحالتها الآن مستخدمة. لا يمكن قبولها أو التحقق منها مرة أخرى.",
          qrCancelledNote: "تم إلغاء هذه التذكرة ولم تعد صالحة للصعود.",
          qrExpiredNote: "انتهت صلاحية هذه التذكرة لمرور موعد الرحلة المحدد.",
          tokenPlaceholderLabel: "رمز QR للتحقق من الرحلة والحجز",
          backMyTicketsBtn: "العودة إلى تذاكري",
          viewHistoryBtn: "عرض سجل الحجوزات",
          visualTitle: "تذكرة صعود لمرة واحدة",
          visualDesc: "لكل من رحلتي الذهاب والعودة تذكرة مستقلة ورمز QR خاص بها، ويتم التحقق من كل تذكرة بشكل منفصل. بعد أول مسح ناجح، تتغير حالة التذكرة إلى مستخدمة ولا يمكن قبول مسح ثانٍ.",
          footerCopy: "© 2026 مسار (MASAR). منصة حجز وإدارة تذاكر حافلات الجامعة.",
          privacyLink: "سياسة الخصوصية",
          helpLink: "الدعم"
        }
      };

      let currentLang = "en";
      let currentStatus = "valid";
      let selectedTrip = null;

      const htmlEl = document.documentElement;
      const langToggleBtn = document.getElementById("langToggleBtn");
      const langToggleLabel = document.getElementById("langToggleLabel");
      const mobileMenuBtn = document.getElementById("mobileMenuBtn");
      const mobileMenuIcon = document.getElementById("mobileMenuIcon");
      const mobileNavDrawer = document.getElementById("mobileNavDrawer");
      const profileMenuBtn = document.getElementById("profileMenuBtn");
      const profileMenuDropdown = document.getElementById("profileMenuDropdown");

      const digitalTicketCard = document.getElementById("digitalTicketCard");
      const ticketStatusBadge = document.getElementById("ticketStatusBadge");
      const ticketStatusIcon = document.getElementById("ticketStatusIcon");
      const ticketStatusText = document.getElementById("ticketStatusText");
      const qrCodeGraphic = document.getElementById("qrCodeGraphic");
      const qrInactiveOverlay = document.getElementById("qrInactiveOverlay");
      const qrOverlayIcon = document.getElementById("qrOverlayIcon");
      const qrOverlayLabel = document.getElementById("qrOverlayLabel");
      const statusDetailNote = document.getElementById("statusDetailNote");

      const ticketDirectionBadge = document.getElementById("ticketDirectionBadge");
      const ticketUniversity = document.getElementById("ticketUniversity");
      const ticketRoute = document.getElementById("ticketRoute");
      const ticketDate = document.getElementById("ticketDate");
      const ticketDepTime = document.getElementById("ticketDepTime");
      const ticketPrice = document.getElementById("ticketPrice");
      const ticketDepLoc = document.getElementById("ticketDepLoc");
      const ticketArrLoc = document.getElementById("ticketArrLoc");

      function loadTripFromSession() {
        // Booking History passes public demo trip details as query parameters.
        const params = new URLSearchParams(window.location.search);
        if (params.has("ticketId")) {
          selectedTrip = {
            reference: params.get("ticketId"), direction: params.get("direction"),
            university: params.get("university"), route: params.get("route"),
            date: params.get("date"), depTime: params.get("time"),
            price: params.get("price"), status: params.get("status"),
            depLoc: params.get("depLoc"), arrLoc: params.get("arrLoc")
          };
          return;
        }
        try {
          const stored = sessionStorage.getItem("masarSelectedTrip");
          if (stored) selectedTrip = JSON.parse(stored);
        } catch (_) {}
      }

      function hydrateTripDetails() {
        if (!selectedTrip) return;
        const dict = translations[currentLang];
        const dirKey = selectedTrip.direction === "return" ? "directionReturn" : "directionOutbound";
        ticketDirectionBadge.setAttribute("data-i18n", dirKey);
        ticketDirectionBadge.textContent = dict[dirKey];

        const ticketId = document.querySelector('[data-i18n="ticketIdText"]');
        if (ticketId && selectedTrip.reference) ticketId.textContent = (currentLang === "ar" ? "رقم التذكرة: " : "Ticket ID: ") + selectedTrip.reference;
        if (selectedTrip.university) ticketUniversity.textContent = selectedTrip.university;
        if (selectedTrip.route) ticketRoute.textContent = selectedTrip.route;
        if (selectedTrip.date) ticketDate.textContent = selectedTrip.date;
        if (selectedTrip.depTime) ticketDepTime.textContent = selectedTrip.depTime;
        if (selectedTrip.price) ticketPrice.textContent = selectedTrip.price;
        if (selectedTrip.depLoc) ticketDepLoc.textContent = selectedTrip.depLoc;
        if (selectedTrip.arrLoc) ticketArrLoc.textContent = selectedTrip.arrLoc;
      }

      function applyTicketStatus(status) {
        currentStatus = status;
        const dict = translations[currentLang];

        document.querySelectorAll(".status-opt-btn").forEach((btn) => {
          const isActive = btn.getAttribute("data-status-opt") === status;
          btn.setAttribute("aria-pressed", String(isActive));
          btn.className = isActive
            ? "status-opt-btn px-gutter-md py-1 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors"
            : "status-opt-btn px-gutter-md py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors";
        });

        const statusConfig = {
          valid: {
            cardBorder: "border-2 border-light-purple-border",
            badgeClass: "inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-success-container text-light-on-success-container text-label-sm",
            icon: "check_circle",
            label: dict.statusValid,
            note: dict.qrOneTimeNote,
            overlay: false
          },
          used: {
            cardBorder: "border border-light-outline-variant",
            badgeClass: "inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-surface-variant text-light-on-surface-variant text-label-sm",
            icon: "task_alt",
            label: dict.statusUsed,
            note: dict.qrUsedNote,
            overlay: true,
            overlayIcon: "task_alt",
            overlayBadgeClass: "px-2.5 py-0.5 rounded-full bg-light-surface-variant text-light-on-surface-variant text-label-sm",
            overlayIconClass: "material-symbols-outlined text-[28px] text-light-on-surface-variant"
          },
          cancelled: {
            cardBorder: "border border-light-error/40",
            badgeClass: "inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-error-container text-light-on-error-container text-label-sm",
            icon: "cancel",
            label: dict.statusCancelled,
            note: dict.qrCancelledNote,
            overlay: true,
            overlayIcon: "cancel",
            overlayBadgeClass: "px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm",
            overlayIconClass: "material-symbols-outlined text-[28px] text-light-error"
          },
          expired: {
            cardBorder: "border border-light-outline-variant",
            badgeClass: "inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant text-label-sm",
            icon: "schedule",
            label: dict.statusExpired,
            note: dict.qrExpiredNote,
            overlay: true,
            overlayIcon: "schedule",
            overlayBadgeClass: "px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant text-label-sm",
            overlayIconClass: "material-symbols-outlined text-[28px] text-light-outline"
          }
        };

        const cfg = statusConfig[status];
        digitalTicketCard.className = `bg-light-surface rounded-xl ${cfg.cardBorder} shadow-md overflow-hidden flex flex-col`;
        ticketStatusBadge.className = cfg.badgeClass;
        ticketStatusIcon.textContent = cfg.icon;
        ticketStatusText.textContent = cfg.label;
        statusDetailNote.textContent = cfg.note;

        if (cfg.overlay) {
          qrCodeGraphic.classList.add("opacity-25");
          qrInactiveOverlay.hidden = false;
          qrOverlayIcon.textContent = cfg.overlayIcon;
          qrOverlayIcon.className = cfg.overlayIconClass;
          qrOverlayLabel.className = cfg.overlayBadgeClass;
          qrOverlayLabel.textContent = cfg.label;
        } else {
          qrCodeGraphic.classList.remove("opacity-25");
          qrInactiveOverlay.hidden = true;
        }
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
        hydrateTripDetails();
        applyTicketStatus(currentStatus);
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

      document.querySelectorAll(".status-opt-btn").forEach((btn) => {
        listen(btn, "click", () => {
          applyTicketStatus(btn.getAttribute("data-status-opt"));
        });
      });

      loadTripFromSession();
      if (selectedTrip && ["valid","used","cancelled","expired"].includes(selectedTrip.status)) currentStatus = selectedTrip.status;
      if (selectedTrip && selectedTrip.lang === "ar") {
        applyLanguage("ar");
      } else {
        hydrateTripDetails();
        applyTicketStatus(currentStatus);
      }
    
  applyLanguage(getLanguage());

}
