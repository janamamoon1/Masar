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
          studentNamePlaceholder: "[Student Name]",
          toggleLabel: "العربية",
          bookingBadge: "Trip Reservation",
          pageTitle: "Book Your Trip",
          pageSubtitle: "Find an available university bus trip and reserve your ticket easily.",
          directionHeading: "Select Trip Direction",
          outboundTitle: "Outbound Trip",
          outboundDesc: "To University Campus",
          returnTitle: "Return Trip",
          returnDesc: "From University Campus",
          separateBookingNotice: "Outbound and return journeys are booked separately, and each journey has its own digital ticket and QR Code.",
          universityLabel: "University",
          univOptAll: "[All Universities Placeholder]",
          univOptA: "[University Placeholder A]",
          univOptB: "[University Placeholder B]",
          routeLabel: "Route",
          routeOptAll: "[All Available Routes]",
          routeOpt1: "[Sample Route 1]",
          routeOpt2: "[Sample Route 2]",
          routeOptNone: "[No Matching Route Demo]",
          dateLabel: "Travel Date",
          searchTripsBtn: "Search Trips",
          availableTripsHeading: "Available Trips",
          dirBadgeOutbound: "Outbound Trip",
          dirBadgeReturn: "Return Trip",
          loadingText: "Searching available trips...",
          emptyTitle: "No trips available",
          emptySubtitle: "Try changing your university, route, or travel date.",
          departureLabel: "Departure",
          arrivalLabel: "Arrival",
          priceLabel: "Ticket Price",
          selectTripBtn: "Select Trip",
          selectedTripBtn: "Selected",
          trip1Route: "[Sample Route Name A]",
          trip1UnivBus: "[University Campus Placeholder] · [Bus Info Placeholder]",
          trip1Date: "[Travel Date Placeholder]",
          trip1Seats: "[Available Seats]",
          trip1DepTime: "[Departure Time]",
          trip1DepLoc: "[Departure Location]",
          trip1ArrTime: "[Arrival Time]",
          trip1ArrLoc: "[Arrival Location]",
          trip1Price: "[Ticket Price]",
          trip2Route: "[Sample Route Name B]",
          trip2UnivBus: "[University Campus Placeholder] · [Bus Info Placeholder]",
          trip2Date: "[Travel Date Placeholder]",
          trip2Seats: "[Available Seats]",
          trip2DepTime: "[Departure Time]",
          trip2DepLoc: "[Departure Location]",
          trip2ArrTime: "[Arrival Time]",
          trip2ArrLoc: "[Arrival Location]",
          trip2Price: "[Ticket Price]",
          selectedSummaryBadge: "Selected Trip Summary",
          continuePaymentBtn: "Continue to Payment",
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
          studentNamePlaceholder: "[اسم الطالب]",
          toggleLabel: "English",
          bookingBadge: "حجز الرحلات",
          pageTitle: "احجز رحلتك",
          pageSubtitle: "ابحث عن رحلة حافلة جامعية متاحة واحجز تذكرتك بسهولة.",
          directionHeading: "اختر اتجاه الرحلة",
          outboundTitle: "رحلة الذهاب",
          outboundDesc: "إلى الحرم الجامعي",
          returnTitle: "رحلة العودة",
          returnDesc: "من الحرم الجامعي",
          separateBookingNotice: "يتم حجز رحلتي الذهاب والعودة بشكل منفصل، ولكل رحلة تذكرتها الرقمية ورمز QR الخاص بها.",
          universityLabel: "الجامعة",
          univOptAll: "[جميع الجامعات - نص تجريبي]",
          univOptA: "[جامعة تجريبية أ]",
          univOptB: "[جامعة تجريبية ب]",
          routeLabel: "المسار",
          routeOptAll: "[جميع المسارات المتاحة]",
          routeOpt1: "[مسار تجريبي 1]",
          routeOpt2: "[مسار تجريبي 2]",
          routeOptNone: "[معاينة عدم توفر رحلات]",
          dateLabel: "تاريخ الرحلة",
          searchTripsBtn: "بحث عن الرحلات",
          availableTripsHeading: "الرحلات المتاحة",
          dirBadgeOutbound: "رحلة الذهاب",
          dirBadgeReturn: "رحلة العودة",
          loadingText: "جاري البحث عن الرحلات المتاحة...",
          emptyTitle: "لا توجد رحلات متاحة",
          emptySubtitle: "حاول تغيير الجامعة أو المسار أو تاريخ الرحلة.",
          departureLabel: "المغادرة",
          arrivalLabel: "الوصول",
          priceLabel: "سعر التذكرة",
          selectTripBtn: "اختر الرحلة",
          selectedTripBtn: "تم الاختيار",
          trip1Route: "[اسم المسار التجريبي أ]",
          trip1UnivBus: "[وجهة الحرم الجامعي] · [معلومات الحافلة]",
          trip1Date: "[تاريخ الرحلة]",
          trip1Seats: "[المقاعد المتاحة]",
          trip1DepTime: "[وقت المغادرة]",
          trip1DepLoc: "[نقطة الانطلاق]",
          trip1ArrTime: "[وقت الوصول]",
          trip1ArrLoc: "[وجهة الوصول]",
          trip1Price: "[سعر التذكرة]",
          trip2Route: "[اسم المسار التجريبي ب]",
          trip2UnivBus: "[وجهة الحرم الجامعي] · [معلومات الحافلة]",
          trip2Date: "[تاريخ الرحلة]",
          trip2Seats: "[المقاعد المتاحة]",
          trip2DepTime: "[وقت المغادرة]",
          trip2DepLoc: "[نقطة الانطلاق]",
          trip2ArrTime: "[وقت الوصول]",
          trip2ArrLoc: "[وجهة الوصول]",
          trip2Price: "[سعر التذكرة]",
          selectedSummaryBadge: "ملخص الرحلة المختارة",
          continuePaymentBtn: "المتابعة إلى الدفع",
          footerCopy: "© 2026 مسار (MASAR). منصة حجز وإدارة تذاكر حافلات الجامعة.",
          privacyLink: "سياسة الخصوصية",
          helpLink: "الدعم"
        }
      };

      let currentLang = "en";
      let currentDirection = "outbound";
      let showingEmpty = false;
      let selectedTripId = null;
      let selectedTripPayload = null;
      const htmlEl = document.documentElement;
      const langToggleBtn = document.getElementById("langToggleBtn");
      const langToggleLabel = document.getElementById("langToggleLabel");
      const mobileMenuBtn = document.getElementById("mobileMenuBtn");
      const mobileMenuIcon = document.getElementById("mobileMenuIcon");
      const mobileNavDrawer = document.getElementById("mobileNavDrawer");
      const profileMenuBtn = document.getElementById("profileMenuBtn");
      const profileMenuDropdown = document.getElementById("profileMenuDropdown");
      const dirOutboundBtn = document.getElementById("dirOutboundBtn");
      const dirReturnBtn = document.getElementById("dirReturnBtn");
      const dirOutboundCheck = document.getElementById("dirOutboundCheck");
      const dirReturnCheck = document.getElementById("dirReturnCheck");
      const availableTripsDirectionBadge = document.getElementById("availableTripsDirectionBadge");
      const searchTripsForm = document.getElementById("searchTripsForm");
      const universitySelect = document.getElementById("universitySelect");
      const routeSelect = document.getElementById("routeSelect");
      const travelDateInput = document.getElementById("travelDateInput");
      const loadingTripsState = document.getElementById("loadingTripsState");
      const emptyTripsState = document.getElementById("emptyTripsState");
      const tripsListContainer = document.getElementById("tripsListContainer");
      const selectedTripSummary = document.getElementById("selectedTripSummary");
      const summaryRouteTitle = document.getElementById("summaryRouteTitle");
      const summaryDetails = document.getElementById("summaryDetails");
      const summaryPrice = document.getElementById("summaryPrice");
      const continuePaymentBtn = document.getElementById("continuePaymentBtn");

      function setDirection(dir) {
        currentDirection = dir;
        const isOutbound = dir === "outbound";
        dirOutboundBtn.setAttribute("aria-pressed", String(isOutbound));
        dirReturnBtn.setAttribute("aria-pressed", String(!isOutbound));
        dirOutboundBtn.className = isOutbound
          ? "flex items-center justify-between gap-gutter-md p-gutter-md rounded-xl border-2 border-light-purple bg-light-purple-container/60 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"
          : "flex items-center justify-between gap-gutter-md p-gutter-md rounded-xl border border-light-outline-variant bg-light-surface hover:border-light-purple text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple";
        dirReturnBtn.className = !isOutbound
          ? "flex items-center justify-between gap-gutter-md p-gutter-md rounded-xl border-2 border-light-purple bg-light-purple-container/60 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple"
          : "flex items-center justify-between gap-gutter-md p-gutter-md rounded-xl border border-light-outline-variant bg-light-surface hover:border-light-purple text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-purple";
        dirOutboundCheck.textContent = isOutbound ? "check_circle" : "radio_button_unchecked";
        dirOutboundCheck.className = isOutbound ? "material-symbols-outlined text-[22px] text-light-purple" : "material-symbols-outlined text-[22px] text-light-outline";
        dirReturnCheck.textContent = !isOutbound ? "check_circle" : "radio_button_unchecked";
        dirReturnCheck.className = !isOutbound ? "material-symbols-outlined text-[22px] text-light-purple" : "material-symbols-outlined text-[22px] text-light-outline";
        if (availableTripsDirectionBadge) {
          const badgeKey = isOutbound ? "dirBadgeOutbound" : "dirBadgeReturn";
          availableTripsDirectionBadge.setAttribute("data-i18n", badgeKey);
          availableTripsDirectionBadge.textContent = translations[currentLang][badgeKey];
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
      }

      listen(dirOutboundBtn, "click", () => setDirection("outbound"));
      listen(dirReturnBtn, "click", () => setDirection("return"));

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

      listen(searchTripsForm, "submit", (e) => {
        e.preventDefault();
        tripsListContainer.hidden = true;
        emptyTripsState.hidden = true;
        selectedTripSummary.hidden = true;
        loadingTripsState.hidden = false;

        setTimeout(() => {
          loadingTripsState.hidden = true;
          const isNone = routeSelect.value === "none";
          showingEmpty = isNone;
          emptyTripsState.hidden = !isNone;
          tripsListContainer.hidden = isNone;
        }, 400);
      });

      document.querySelectorAll(".select-trip-btn").forEach((btn) => {
        listen(btn, "click", () => {
          const tripId = btn.getAttribute("data-select-trip");
          selectedTripId = tripId;
          const dict = translations[currentLang];
          const prefix = tripId === "trip-1" ? "trip1" : "trip2";

          document.querySelectorAll(".trip-card").forEach((card) => {
            const isSelected = card.getAttribute("data-trip-id") === tripId;
            card.className = isSelected
              ? "trip-card bg-light-surface rounded-xl border-2 border-light-purple p-gutter-lg shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg transition-colors"
              : "trip-card bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg transition-colors";
            const cardBtn = card.querySelector(".select-trip-btn span");
            if (cardBtn) cardBtn.textContent = isSelected ? dict.selectedTripBtn : dict.selectTripBtn;
          });

          const selectedUnivText = universitySelect.options[universitySelect.selectedIndex]?.textContent || dict.univOptA;
          selectedTripPayload = {
            direction: currentDirection,
            university: universitySelect.value === "all" ? dict.univOptA : selectedUnivText,
            route: dict[prefix + "Route"],
            date: travelDateInput.value || dict[prefix + "Date"],
            depTime: dict[prefix + "DepTime"],
            arrTime: dict[prefix + "ArrTime"],
            depLoc: dict[prefix + "DepLoc"],
            arrLoc: dict[prefix + "ArrLoc"],
            price: dict[prefix + "Price"],
            lang: currentLang
          };

          summaryRouteTitle.textContent = selectedTripPayload.route;
          summaryDetails.textContent = `${selectedTripPayload.depLoc} → ${selectedTripPayload.arrLoc} · ${selectedTripPayload.date} · ${selectedTripPayload.depTime}`;
          summaryPrice.textContent = selectedTripPayload.price;
          const params = new URLSearchParams(selectedTripPayload);
          continuePaymentBtn.setAttribute("href", `/student/booking/payment?${params.toString()}`);
          selectedTripSummary.hidden = false;
          selectedTripSummary.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      });

      listen(continuePaymentBtn, "click", () => {
        if (!selectedTripPayload) return;
        try {
          sessionStorage.setItem("masarSelectedTrip", JSON.stringify(selectedTripPayload));
        } catch (_) {}
      });
    
  applyLanguage(getLanguage());

}
