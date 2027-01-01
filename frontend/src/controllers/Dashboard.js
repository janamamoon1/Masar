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
          welcomeBadge: "Student Portal",
          welcomeTitle: "Welcome back, [Student Name]!",
          welcomeSubtitle: "Manage your university bus trips and tickets easily with MASAR.",
          bookTripBtn: "Book a Trip",
          upcomingTripHeading: "Upcoming Trip",
          previewEmptyBtn: "Preview Empty State",
          previewTripBtn: "Show Sample Trip",
          universityDestLabel: "University / Destination",
          sampleDestination: "[University Campus Destination]",
          statusConfirmed: "Confirmed",
          statusCancelled: "Cancelled",
          routeLabel: "Bus Route",
          sampleRoute: "[Route Placeholder]",
          dateLabel: "Travel Date",
          sampleDate: "[Travel Date]",
          timeLabel: "Departure Time",
          sampleTime: "[Departure Time]",
          pointLabel: "Departure Point",
          samplePoint: "[Departure Point]",
          ticketReadyHint: "Your digital QR ticket is available in My Tickets.",
          viewTicketBtn: "View Ticket",
          emptyTripTitle: "No upcoming trips yet.",
          emptyTripSubtitle: "Explore available bus trips and book your next journey.",
          quickActionsHeading: "Quick Actions",
          actionBrowseTrips: "Browse Available Trips",
          actionViewTickets: "View My Tickets",
          actionEditProfile: "Edit My Profile",
          myTicketsHeading: "My Tickets Overview",
          viewAllTickets: "View All Tickets",
          upcomingTicketsLabel: "Upcoming Tickets",
          usedTicketsLabel: "Used Tickets",
          cancelledTicketsLabel: "Cancelled Tickets",
          recentActivityHeading: "Recent Booking Activity",
          viewBookingHistory: "View Booking History",
          colTripRoute: "Trip / Route",
          colTravelDate: "Travel Date",
          colBookingStatus: "Booking Status",
          sampleActivity1Route: "[Sample Route Placeholder 1]",
          sampleActivity1Date: "[Sample Date 1]",
          sampleActivity2Route: "[Sample Route Placeholder 2]",
          sampleActivity2Date: "[Sample Date 2]",
          sampleActivity3Route: "[Sample Route Placeholder 3]",
          sampleActivity3Date: "[Sample Date 3]",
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
          welcomeBadge: "بوابة الطالب",
          welcomeTitle: "مرحباً بعودتك، [اسم الطالب]!",
          welcomeSubtitle: "أدر رحلات الحافلات الجامعية وتذاكرك بسهولة مع مسار.",
          bookTripBtn: "احجز رحلة",
          upcomingTripHeading: "الرحلة القادمة",
          previewEmptyBtn: "معاينة الحالة الفارغة",
          previewTripBtn: "عرض رحلة نموذجية",
          universityDestLabel: "الجامعة / الوجهة",
          sampleDestination: "[وجهة الحرم الجامعي - نص تجريبي]",
          statusConfirmed: "مؤكدة",
          statusCancelled: "ملغاة",
          routeLabel: "مسار الحافلة",
          sampleRoute: "[مسار الحافلة - نص تجريبي]",
          dateLabel: "تاريخ الرحلة",
          sampleDate: "[تاريخ الرحلة]",
          timeLabel: "وقت المغادرة",
          sampleTime: "[وقت المغادرة]",
          pointLabel: "نقطة الانطلاق",
          samplePoint: "[نقطة الانطلاق]",
          ticketReadyHint: "تذكرة QR الرقمية الخاصة بك متاحة في قسم تذاكري.",
          viewTicketBtn: "عرض التذكرة",
          emptyTripTitle: "لا توجد رحلات قادمة بعد.",
          emptyTripSubtitle: "استكشف رحلات الحافلات المتاحة واحجز رحلتك القادمة.",
          quickActionsHeading: "إجراءات سريعة",
          actionBrowseTrips: "استعراض الرحلات المتاحة",
          actionViewTickets: "عرض تذاكري",
          actionEditProfile: "تعديل ملفي الشخصي",
          myTicketsHeading: "ملخص تذاكري",
          viewAllTickets: "عرض جميع التذاكر",
          upcomingTicketsLabel: "التذاكر القادمة",
          usedTicketsLabel: "التذاكر المستخدمة",
          cancelledTicketsLabel: "التذاكر الملغاة",
          recentActivityHeading: "نشاط الحجز الأخير",
          viewBookingHistory: "عرض سجل الحجوزات",
          colTripRoute: "الرحلة / المسار",
          colTravelDate: "تاريخ الرحلة",
          colBookingStatus: "حالة الحجز",
          sampleActivity1Route: "[مسار رحلة تجريبي 1]",
          sampleActivity1Date: "[تاريخ تجريبي 1]",
          sampleActivity2Route: "[مسار رحلة تجريبي 2]",
          sampleActivity2Date: "[تاريخ تجريبي 2]",
          sampleActivity3Route: "[مسار رحلة تجريبي 3]",
          sampleActivity3Date: "[تاريخ تجريبي 3]",
          footerCopy: "© 2026 مسار (MASAR). منصة حجز وإدارة تذاكر حافلات الجامعة.",
          privacyLink: "سياسة الخصوصية",
          helpLink: "الدعم"
        }
      };

      let currentLang = "en";
      let showingEmpty = false;
      const htmlEl = document.documentElement;
      const langToggleBtn = document.getElementById("langToggleBtn");
      const langToggleLabel = document.getElementById("langToggleLabel");
      const mobileMenuBtn = document.getElementById("mobileMenuBtn");
      const mobileMenuIcon = document.getElementById("mobileMenuIcon");
      const mobileNavDrawer = document.getElementById("mobileNavDrawer");
      const profileMenuBtn = document.getElementById("profileMenuBtn");
      const profileMenuDropdown = document.getElementById("profileMenuDropdown");
      const toggleEmptyTripBtn = document.getElementById("toggleEmptyTripBtn");
      const upcomingTripCard = document.getElementById("upcomingTripCard");
      const emptyTripCard = document.getElementById("emptyTripCard");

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

        toggleEmptyTripBtn.textContent = showingEmpty ? dict.previewTripBtn : dict.previewEmptyBtn;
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

      listen(profileMenuBtn, "click", () => {
        const isOpen = !profileMenuDropdown.hidden;
        profileMenuDropdown.hidden = isOpen;
        profileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
      });

      listen(toggleEmptyTripBtn, "click", () => {
        showingEmpty = !showingEmpty;
        upcomingTripCard.hidden = showingEmpty;
        emptyTripCard.hidden = !showingEmpty;
        toggleEmptyTripBtn.textContent = showingEmpty
          ? translations[currentLang].previewTripBtn
          : translations[currentLang].previewEmptyBtn;
      });
    
  applyLanguage(getLanguage());

}
