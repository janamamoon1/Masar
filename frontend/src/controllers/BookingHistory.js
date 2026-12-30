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
          topBarTitle: "Booking History",
          studentNamePlaceholder: "[Student Name]",
          toggleLabel: "العربية",
          pageTitle: "Booking History",
          pageSubtitle: "Keep track of your previous bus booking activities and payment results.",
          filterAll: "All Bookings",
          filterSuccessful: "Successful",
          filterCancelled: "Cancelled",
          filterFailed: "Payment Failed",
          searchPlaceholder: "Search reference or route...",
          sortNewest: "Newest First",
          sortOldest: "Oldest First",
          directionOutbound: "Outbound",
          directionReturn: "Return",
          statusConfirmed: "Confirmed",
          statusCancelled: "Cancelled",
          statusFailed: "Payment Failed",
          routeLabel: "Bus Route",
          travelDateLabel: "Travel Date & Time",
          bookingDateLabel: "Booking Date",
          priceLabel: "Ticket Price",
          bookingStatusLabel: "Booking Status",
          paymentStatusLabel: "Payment Status:",
          directionLabel: "Journey Direction",
          payStatusPaid: "Successful (Mock)",
          payStatusNotCollected: "Not Collected (Mock)",
          payStatusFailed: "Failed",
          sampleUniv: "[University Campus Placeholder]",
          sampleTravelDateTime: "[Travel Date] · [Departure Time]",
          samplePrice: "[Ticket Price]",
          ref1: "[Booking Ref A]",
          ref2: "[Booking Ref B]",
          ref3: "[Booking Ref C]",
          ref4: "[Booking Ref D]",
          route1: "[Route Name A]",
          route2: "[Route Name B]",
          route3: "[Route Name C]",
          route4: "[Route Name D]",
          bookingDate1: "[Booking Date A]",
          bookingDate2: "[Booking Date B]",
          bookingDate3: "[Booking Date C]",
          bookingDate4: "[Booking Date D]",
          viewDetailsBtn: "View Details",
          emptyTitle: "No Booking History Yet",
          emptyDesc: "Your previous booking activities will appear here once you start booking university bus trips.",
          browseTripsBtn: "Browse Trips",
          visualTitle: "Complete Booking Timeline",
          visualDesc: "Review past booking references, payment outcomes, and access digital tickets for confirmed trips.",
          modalHeading: "Booking Record Details",
          noQrNotice: "No digital QR ticket is issued for cancelled or failed-payment bookings.",
          closeBtn: "Close",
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
          topBarTitle: "سجل الحجوزات",
          studentNamePlaceholder: "[اسم الطالب]",
          toggleLabel: "English",
          pageTitle: "سجل الحجوزات",
          pageSubtitle: "تابع أنشطة حجز الحافلات السابقة ونتائج الدفع الخاصة بك.",
          filterAll: "جميع الحجوزات",
          filterSuccessful: "الناجحة",
          filterCancelled: "الملغاة",
          filterFailed: "فشل الدفع",
          searchPlaceholder: "ابحث برقم المرجع أو المسار...",
          sortNewest: "الأحدث أولاً",
          sortOldest: "الأقدم أولاً",
          directionOutbound: "ذهاب",
          directionReturn: "عودة",
          statusConfirmed: "مؤكد",
          statusCancelled: "ملغى",
          statusFailed: "فشل الدفع",
          routeLabel: "مسار الحافلة",
          travelDateLabel: "تاريخ ووقت السفر",
          bookingDateLabel: "تاريخ الحجز",
          priceLabel: "سعر التذكرة",
          bookingStatusLabel: "حالة الحجز",
          paymentStatusLabel: "حالة الدفع:",
          directionLabel: "اتجاه الرحلة",
          payStatusPaid: "ناجح (دفع تجريبي)",
          payStatusNotCollected: "لم يتم التحصيل (تجريبي)",
          payStatusFailed: "فشل",
          sampleUniv: "[وجهة الحرم الجامعي - نص تجريبي]",
          sampleTravelDateTime: "[تاريخ السفر] · [وقت المغادرة]",
          samplePrice: "[سعر التذكرة]",
          ref1: "[مرجع الحجز أ]",
          ref2: "[مرجع الحجز ب]",
          ref3: "[مرجع الحجز ج]",
          ref4: "[مرجع الحجز د]",
          route1: "[اسم المسار أ]",
          route2: "[اسم المسار ب]",
          route3: "[اسم المسار ج]",
          route4: "[اسم المسار د]",
          bookingDate1: "[تاريخ الحجز أ]",
          bookingDate2: "[تاريخ الحجز ب]",
          bookingDate3: "[تاريخ الحجز ج]",
          bookingDate4: "[تاريخ الحجز د]",
          viewDetailsBtn: "عرض التفاصيل",
          emptyTitle: "لا يوجد سجل حجوزات بعد",
          emptyDesc: "ستظهر أنشطة الحجز السابقة هنا بمجرد البدء في حجز رحلات حافلات الجامعة.",
          browseTripsBtn: "استعراض الرحلات",
          visualTitle: "سجل الحجوزات الكامل",
          visualDesc: "راجع مراجع الحجز السابقة ونتائج الدفع وافتح التذاكر الرقمية للرحلات المؤكدة.",
          modalHeading: "تفاصيل سجل الحجز",
          noQrNotice: "لا يتم إصدار تذكرة QR رقمية للحجوزات الملغاة أو التي فشل دفعها.",
          closeBtn: "إغلاق",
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
      const historyListContainer = document.getElementById("historyListContainer");
      const emptyHistoryState = document.getElementById("emptyHistoryState");
      const historySearchInput = document.getElementById("historySearchInput");
      const historySortSelect = document.getElementById("historySortSelect");
      const bookingDetailsModal = document.getElementById("bookingDetailsModal");
      const closeModalBtn = document.getElementById("closeModalBtn");
      const modalDoneBtn = document.getElementById("modalDoneBtn");

      function updateVisibleRecords() {
        const query = (historySearchInput.value || "").trim().toLowerCase();
        const sortOrder = historySortSelect.value;
        const cards = Array.from(document.querySelectorAll(".booking-record-card"));

        cards.sort((a, b) => {
          const dateA = a.getAttribute("data-booking-timestamp") || "";
          const dateB = b.getAttribute("data-booking-timestamp") || "";
          return sortOrder === "oldest"
            ? dateA.localeCompare(dateB)
            : dateB.localeCompare(dateA);
        });

        let visibleCount = 0;
        cards.forEach((card) => {
          historyListContainer.appendChild(card);
          const status = card.getAttribute("data-booking-status");
          const searchText = (card.innerText || "").toLowerCase();
          const matchesFilter = currentFilter === "all" || status === currentFilter;
          const matchesQuery = !query || searchText.includes(query);
          const show = matchesFilter && matchesQuery;
          card.hidden = !show;
          if (show) visibleCount += 1;
        });

        historyListContainer.hidden = visibleCount === 0;
        emptyHistoryState.hidden = visibleCount > 0;
      }

      function applyFilter(filter) {
        currentFilter = filter;
        document.querySelectorAll(".filter-tab-btn").forEach((btn) => {
          const isActive = btn.getAttribute("data-filter") === filter;
          btn.setAttribute("aria-pressed", String(isActive));
          btn.className = isActive
            ? "filter-tab-btn px-gutter-md py-1.5 rounded-full text-label-lg bg-light-purple text-light-on-purple transition-colors whitespace-nowrap"
            : "filter-tab-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap";
        });
        updateVisibleRecords();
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
          if (dict[key] !== undefined) {
            el.textContent = dict[key];
          }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
          const key = el.getAttribute("data-i18n-placeholder");
          if (dict[key] !== undefined) {
            el.setAttribute("placeholder", dict[key]);
          }
        });
      }

      listen(langToggleBtn, "click", () => {
        applyLanguage(currentLang === "en" ? "ar" : "en");
      });

      document.querySelectorAll(".filter-tab-btn").forEach((btn) => {
        listen(btn, "click", () => {
          applyFilter(btn.getAttribute("data-filter"));
        });
      });

      listen(historySearchInput, "input", updateVisibleRecords);
      listen(historySortSelect, "change", updateVisibleRecords);

      listen(mobileMenuBtn, "click", () => {
        const isHidden = mobileNavDrawer.hidden;
        mobileNavDrawer.hidden = !isHidden;
        mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
        mobileMenuIcon.textContent = isHidden ? "close" : "menu";
      });

      listen(profileMenuBtn, "click", (e) => {
        e.stopPropagation();
        const isHidden = profileMenuDropdown.hidden;
        profileMenuDropdown.hidden = !isHidden;
        profileMenuBtn.setAttribute("aria-expanded", String(isHidden));
      });

      listen(document, "click", () => {
        if (!profileMenuDropdown.hidden) {
          profileMenuDropdown.hidden = true;
          profileMenuBtn.setAttribute("aria-expanded", "false");
        }
      });

      // Modal for Cancelled / Payment Failed records (never generates or displays QR codes)
      document.querySelectorAll(".open-record-modal-btn").forEach((btn) => {
        listen(btn, "click", () => {
          const card = btn.closest(".booking-record-card");
          if (!card) return;
          const dict = translations[currentLang];
          const status = card.getAttribute("data-booking-status");
          const dir = card.getAttribute("data-booking-direction");
          const payStatus = card.getAttribute("data-payment-status");

          document.getElementById("modalRef").textContent = card.getAttribute("data-booking-ref") || "";
          document.getElementById("modalRoute").textContent = card.getAttribute("data-booking-route") || "";
          document.getElementById("modalDirection").textContent = dir === "return" ? dict.directionReturn : dict.directionOutbound;
          document.getElementById("modalTravelDateTime").textContent = (card.getAttribute("data-booking-travel-date") || "") + " · " + (card.getAttribute("data-booking-time") || "");
          document.getElementById("modalBookingDate").textContent = card.getAttribute("data-booking-date") || "";

          const statusEl = document.getElementById("modalBookingStatus");
          statusEl.textContent = status === "failed" ? dict.statusFailed : dict.statusCancelled;
          statusEl.className = status === "failed" ? "font-semibold text-light-error" : "font-semibold text-light-on-surface-variant";

          const payEl = document.getElementById("modalPaymentStatus");
          payEl.textContent = payStatus === "Failed" ? dict.payStatusFailed : dict.payStatusNotCollected;
          payEl.className = payStatus === "Failed" ? "font-semibold text-light-error" : "font-semibold text-light-on-surface-variant";

          bookingDetailsModal.hidden = false;
        });
      });

      function closeModal() {
        bookingDetailsModal.hidden = true;
      }

      listen(closeModalBtn, "click", closeModal);
      listen(modalDoneBtn, "click", closeModal);
      listen(bookingDetailsModal, "click", (e) => {
        if (e.target === bookingDetailsModal) closeModal();
      });

      // Pass selected booking params to My Digital Ticket for confirmed bookings
      document.querySelectorAll(".view-details-link").forEach((link) => {
        listen(link, "click", () => {
          const card = link.closest(".booking-record-card");
          if (!card) return;
          const params = new URLSearchParams({
            ticketId: card.getAttribute("data-booking-ref") || "",
            direction: card.getAttribute("data-booking-direction") || "outbound",
            university: card.getAttribute("data-booking-univ") || "",
            route: card.getAttribute("data-booking-route") || "",
            date: card.getAttribute("data-booking-travel-date") || "",
            time: card.getAttribute("data-booking-time") || "",
            price: card.getAttribute("data-booking-price") || "",
            depLoc: card.getAttribute("data-booking-dep") || "",
            arrLoc: card.getAttribute("data-booking-arr") || "",
            status: "valid"
          });
          link.setAttribute("href", "/student/ticket?" + params.toString());
        });
      });
    
  applyLanguage(getLanguage());

}
