// Scoped preview interactions migrated from the provided Stitch export.
// API-backed behavior belongs in services; this controller is only the UI demo.
export default function init({ document, listen, setTimeout, setInterval, clearTimeout, clearInterval, syncLanguage, getLanguage, syncRole, getRole, sessionStorage }) {

      const translations = {
        en: {
          brandName: "MASAR",
          operatorPortalLabel: "Operator Portal",
          navDashboard: "Dashboard",
          navAssignedTrips: "My Assigned Trips",
          navPassengerLists: "Passenger Lists",
          navQrScanner: "QR Scanner",
          navValidationHistory: "Validation History",
          signOut: "Sign Out",
          topBarTitle: "My Assigned Trips",
          previewRoleLabel: "Preview Role:",
          roleOwner: "Bus Owner",
          roleEmployee: "Driver",
          operatorNamePlaceholder: "[Operator Name]",
          toggleLabel: "العربية",
          pageTitle: "My Assigned Trips",
          totalTripsLabel: "Assigned Trips",
          pageSubtitle: "View and manage the bus trips assigned to you.",
          filterAll: "All Trips",
          filterUpcoming: "Upcoming",
          filterCompleted: "Completed",
          filterCancelled: "Cancelled",
          searchPlaceholder: "Search trip ref or route...",
          statusUpcoming: "Upcoming",
          statusCompleted: "Completed",
          statusCancelled: "Cancelled",
          sampleUniv: "[University Campus Placeholder]",
          routeLabel: "Route",
          dateLabel: "Travel Date",
          timeLabel: "Departure",
          busLabel: "Assigned Bus",
          sampleDate: "[Travel Date]",
          sampleTime: "[Time]",
          trip1Ref: "[Trip Ref A]",
          trip2Ref: "[Trip Ref B]",
          trip3Ref: "[Trip Ref C]",
          trip4Ref: "[Trip Ref D]",
          trip1Route: "[Route Name A]",
          trip2Route: "[Route Name B]",
          trip3Route: "[Route Name C]",
          trip4Route: "[Route Name D]",
          trip1Bus: "[Bus ID A]",
          trip2Bus: "[Bus ID B]",
          trip3Bus: "[Bus ID C]",
          trip4Bus: "[Bus ID D]",
          trip1PassengersCount: "38 / 45 Passengers",
          trip2PassengersCount: "42 / 45 Passengers",
          trip3PassengersCount: "45 / 45 Passengers",
          trip4PassengersCount: "17 / 45 Passengers",
          viewPassengersBtn: "View Passengers",
          scanTicketsBtn: "Scan Tickets",
          viewHistoryBtn: "View Validation History",
          emptyTitle: "No Assigned Trips",
          emptyDesc: "You currently have no bus trips assigned to your account.",
          backToDashboardBtn: "Back to Dashboard",
          footerCopy: "© 2026 MASAR. Operator Portal — University Bus Operations.",
          privacyLink: "Privacy Policy",
          helpLink: "Support"
        },
        ar: {
          brandName: "مسار | MASAR",
          operatorPortalLabel: "بوابة المشغل",
          navDashboard: "لوحة التحكم",
          navAssignedTrips: "رحلاتي المخصصة",
          navPassengerLists: "قوائم الركاب",
          navQrScanner: "ماسح رمز QR",
          navValidationHistory: "سجل التحقق",
          signOut: "تسجيل الخروج",
          topBarTitle: "رحلاتي المخصصة",
          previewRoleLabel: "معاينة الدور:",
          roleOwner: "مالك الحافلة",
          roleEmployee: "سائق",
          operatorNamePlaceholder: "[اسم المشغل]",
          toggleLabel: "English",
          pageTitle: "رحلاتي المخصصة",
          totalTripsLabel: "رحلات مخصصة",
          pageSubtitle: "استعرض وأدر رحلات الحافلات المخصصة لك.",
          filterAll: "جميع الرحلات",
          filterUpcoming: "القادمة",
          filterCompleted: "المكتملة",
          filterCancelled: "الملغاة",
          searchPlaceholder: "ابحث بمرجع الرحلة أو المسار...",
          statusUpcoming: "قادمة",
          statusCompleted: "مكتملة",
          statusCancelled: "ملغاة",
          sampleUniv: "[وجهة الحرم الجامعي - نص تجريبي]",
          routeLabel: "المسار",
          dateLabel: "تاريخ السفر",
          timeLabel: "المغادرة",
          busLabel: "الحافلة المخصصة",
          sampleDate: "[تاريخ السفر]",
          sampleTime: "[الوقت]",
          trip1Ref: "[مرجع الرحلة أ]",
          trip2Ref: "[مرجع الرحلة ب]",
          trip3Ref: "[مرجع الرحلة ج]",
          trip4Ref: "[مرجع الرحلة د]",
          trip1Route: "[اسم المسار أ]",
          trip2Route: "[اسم المسار ب]",
          trip3Route: "[اسم المسار ج]",
          trip4Route: "[اسم المسار د]",
          trip1Bus: "[رقم الحافلة أ]",
          trip2Bus: "[رقم الحافلة ب]",
          trip3Bus: "[رقم الحافلة ج]",
          trip4Bus: "[رقم الحافلة د]",
          trip1PassengersCount: "38 / 45 راكباً",
          trip2PassengersCount: "42 / 45 راكباً",
          trip3PassengersCount: "45 / 45 راكباً",
          trip4PassengersCount: "17 / 45 راكباً",
          viewPassengersBtn: "عرض الركاب",
          scanTicketsBtn: "مسح التذاكر",
          viewHistoryBtn: "عرض سجل التحقق",
          emptyTitle: "لا توجد رحلات مخصصة",
          emptyDesc: "لا توجد حالياً أي رحلات حافلات مخصصة لحسابك.",
          backToDashboardBtn: "العودة إلى لوحة التحكم",
          footerCopy: "© 2026 مسار (MASAR). بوابة المشغل — عمليات حافلات الجامعة.",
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
      const tripsListContainer = document.getElementById("tripsListContainer");
      const emptyTripsState = document.getElementById("emptyTripsState");
      const tripSearchInput = document.getElementById("tripSearchInput");
      const totalTripsCount = document.getElementById("totalTripsCount");
      const roleSwitchBtns = document.querySelectorAll(".role-switch-btn");

      function setRole(role) {
        syncRole(role);
        const isOwner = role === "owner";
        document.querySelectorAll('[data-owner-only="true"]').forEach((el) => {
          if (isOwner) el.removeAttribute("hidden");
          else el.setAttribute("hidden", "");
        });
        roleSwitchBtns.forEach((btn) => {
          const active = btn.getAttribute("data-role") === role;
          btn.setAttribute("aria-pressed", active ? "true" : "false");
          btn.className = active
            ? "role-switch-btn px-2.5 py-1 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors"
            : "role-switch-btn px-2.5 py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors";
        });
      }

      roleSwitchBtns.forEach((btn) => {
        listen(btn, "click", () => {
          const role = btn.getAttribute("data-role");
          if (role) setRole(role);
        });
      });

      function updateVisibleTrips() {
        const query = (tripSearchInput.value || "").trim().toLowerCase();
        const cards = Array.from(document.querySelectorAll(".assigned-trip-card"));
        let visibleCount = 0;

        cards.forEach((card) => {
          const status = card.getAttribute("data-trip-status");
          const text = (card.innerText || "").toLowerCase();
          const matchesFilter = currentFilter === "all" || status === currentFilter;
          const matchesQuery = !query || text.includes(query);
          const show = matchesFilter && matchesQuery;
          card.hidden = !show;
          if (show) visibleCount += 1;
        });

        totalTripsCount.textContent = String(visibleCount);
        tripsListContainer.hidden = visibleCount === 0;
        emptyTripsState.hidden = visibleCount > 0;
      }

      function applyFilter(filter) {
        currentFilter = filter;
        document.querySelectorAll(".trip-filter-btn").forEach((btn) => {
          const isActive = btn.getAttribute("data-filter") === filter;
          btn.setAttribute("aria-pressed", String(isActive));
          btn.className = isActive
            ? "trip-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg bg-light-purple text-light-on-purple transition-colors whitespace-nowrap"
            : "trip-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap";
        });
        updateVisibleTrips();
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

      document.querySelectorAll(".trip-filter-btn").forEach((btn) => {
        listen(btn, "click", () => {
          applyFilter(btn.getAttribute("data-filter"));
        });
      });

      listen(tripSearchInput, "input", updateVisibleTrips);

      listen(mobileMenuBtn, "click", () => {
        const isHidden = mobileNavDrawer.hidden;
        mobileNavDrawer.hidden = !isHidden;
        mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
        mobileMenuIcon.textContent = isHidden ? "close" : "menu";
      });
    
  applyLanguage(getLanguage());

  setRole(getRole());

}
