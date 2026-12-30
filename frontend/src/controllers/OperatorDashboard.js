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
          topBarTitle: "Operator Dashboard",
          previewRoleLabel: "Preview Role:",
          roleOwner: "Bus Owner",
          roleEmployee: "Driver",
          operatorNamePlaceholder: "[Operator Name]",
          toggleLabel: "العربية",
          welcomeHeading: "Welcome back, [Operator Name]!",
          welcomeSubtitle: "Manage your assigned bus trips and verify passenger tickets easily.",
          currentDate: "Friday, Dec 25, 2026",
          statAssignedTrips: "Assigned Trips",
          statAssignedTripsDesc: "Active routes today",
          statTotalPassengers: "Total Passengers",
          statTotalPassengersDesc: "Booked across trips",
          statVerifiedTickets: "Verified Tickets",
          statVerifiedTicketsDesc: "Successfully scanned",
          statPending: "Pending Verification",
          statPendingDesc: "Not yet scanned",
          actionScanQr: "Scan QR Ticket",
          actionViewTrips: "View Assigned Trips",
          actionValidationHistory: "Validation History",
          assignedTripsHeading: "My Assigned Trips",
          trip1Ref: "[Trip Ref A]",
          trip2Ref: "[Trip Ref B]",
          sampleUniv: "[University Campus Placeholder]",
          statusBoarding: "Boarding",
          statusScheduled: "Scheduled",
          routeLabel: "Route / Destination",
          dateTimeLabel: "Date & Departure",
          busLabel: "Assigned Bus",
          trip1Route: "[Route Name A]",
          trip2Route: "[Route Name B]",
          sampleDateTime: "[Travel Date] · [Time]",
          trip1Bus: "[Bus ID A]",
          trip2Bus: "[Bus ID B]",
          trip1PassengersCount: "38 / 45 Passengers",
          trip2PassengersCount: "42 / 45 Passengers",
          viewPassengersBtn: "View Passengers",
          scanTicketsBtn: "Scan Tickets",
          validationHeading: "Recent Validation Activity",
          colTicketRef: "Ticket Reference",
          colTripRef: "Trip Reference",
          colValidationTime: "Validation Date & Time",
          colResult: "Validation Result",
          val1Ticket: "[Ticket Ref 101]",
          val2Ticket: "[Ticket Ref 102]",
          val3Ticket: "[Ticket Ref 103]",
          sampleValTime: "[Date] · [Time]",
          resultVerified: "Successful Verification",
          resultInvalid: "Rejected",
          validationRestrictedNote: "Access Denied — Full validation history is restricted to authorized Bus Owners.",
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
          topBarTitle: "لوحة تحكم المشغل",
          previewRoleLabel: "معاينة الدور:",
          roleOwner: "مالك الحافلة",
          roleEmployee: "سائق",
          operatorNamePlaceholder: "[اسم المشغل]",
          toggleLabel: "English",
          welcomeHeading: "مرحباً بعودتك، [اسم المشغل]!",
          welcomeSubtitle: "أدر رحلات الحافلات المخصصة لك وتحقق من تذاكر الركاب بسهولة.",
          currentDate: "الجمعة، 25 ديسمبر 2026",
          statAssignedTrips: "الرحلات المخصصة",
          statAssignedTripsDesc: "مسارات نشطة اليوم",
          statTotalPassengers: "إجمالي الركاب",
          statTotalPassengersDesc: "محجوزة عبر الرحلات",
          statVerifiedTickets: "التذاكر المتحقق منها",
          statVerifiedTicketsDesc: "تم مسحها بنجاح",
          statPending: "بانتظار التحقق",
          statPendingDesc: "لم يتم مسحها بعد",
          actionScanQr: "مسح تذكرة QR",
          actionViewTrips: "عرض الرحلات المخصصة",
          actionValidationHistory: "سجل التحقق",
          assignedTripsHeading: "رحلاتي المخصصة",
          trip1Ref: "[مرجع الرحلة أ]",
          trip2Ref: "[مرجع الرحلة ب]",
          sampleUniv: "[وجهة الحرم الجامعي - نص تجريبي]",
          statusBoarding: "جاري الصعود",
          statusScheduled: "مجدولة",
          routeLabel: "المسار / الوجهة",
          dateTimeLabel: "التاريخ والمغادرة",
          busLabel: "الحافلة المخصصة",
          trip1Route: "[اسم المسار أ]",
          trip2Route: "[اسم المسار ب]",
          sampleDateTime: "[تاريخ السفر] · [الوقت]",
          trip1Bus: "[رقم الحافلة أ]",
          trip2Bus: "[رقم الحافلة ب]",
          trip1PassengersCount: "38 / 45 راكباً",
          trip2PassengersCount: "42 / 45 راكباً",
          viewPassengersBtn: "عرض الركاب",
          scanTicketsBtn: "مسح التذاكر",
          validationHeading: "نشاط التحقق الأخير",
          colTicketRef: "مرجع التذكرة",
          colTripRef: "مرجع الرحلة",
          colValidationTime: "تاريخ ووقت التحقق",
          colResult: "نتيجة التحقق",
          val1Ticket: "[مرجع التذكرة 101]",
          val2Ticket: "[مرجع التذكرة 102]",
          val3Ticket: "[مرجع التذكرة 103]",
          sampleValTime: "[التاريخ] · [الوقت]",
          resultVerified: "تم التحقق بنجاح",
          resultInvalid: "مرفوضة",
          validationRestrictedNote: "تم رفض الوصول — سجل التحقق الكامل مقصور على مالكي الحافلات المعتمدين.",
          footerCopy: "© 2026 مسار (MASAR). بوابة المشغل — عمليات حافلات الجامعة.",
          privacyLink: "سياسة الخصوصية",
          helpLink: "الدعم"
        }
      };

      let currentLang = "en";
      const htmlEl = document.documentElement;
      const langToggleBtn = document.getElementById("langToggleBtn");
      const langToggleLabel = document.getElementById("langToggleLabel");
      const mobileMenuBtn = document.getElementById("mobileMenuBtn");
      const mobileMenuIcon = document.getElementById("mobileMenuIcon");
      const mobileNavDrawer = document.getElementById("mobileNavDrawer");
      const roleSwitchBtns = document.querySelectorAll(".role-switch-btn");

      function setRole(role) {
        syncRole(role);
        const isOwner = role === "owner";
        document.querySelectorAll('[data-owner-only="true"]').forEach((el) => {
          if (isOwner) el.removeAttribute("hidden");
          else el.setAttribute("hidden", "");
        });
        document.querySelectorAll('[data-employee-only="true"]').forEach((el) => {
          if (isOwner) el.setAttribute("hidden", "");
          else el.removeAttribute("hidden");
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
      }

      listen(langToggleBtn, "click", () => {
        applyLanguage(currentLang === "en" ? "ar" : "en");
      });

      listen(mobileMenuBtn, "click", () => {
        const isHidden = mobileNavDrawer.hidden;
        mobileNavDrawer.hidden = !isHidden;
        mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
        mobileMenuIcon.textContent = isHidden ? "close" : "menu";
      });
    
  applyLanguage(getLanguage());

  setRole(getRole());

}
