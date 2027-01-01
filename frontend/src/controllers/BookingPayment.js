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
          topBarTitle: "Booking Review & Payment",
          studentNamePlaceholder: "[Student Name]",
          toggleLabel: "العربية",
          backToTrips: "Back to Browse Trips",
          pageTitle: "Booking Review & Payment",
          pageSubtitle: "Review your selected trip details and complete your payment securely.",
          reservationTitle: "Temporary Seat Reservation",
          reservationNotice: "Your selected seat is temporarily reserved for 10 minutes while you complete the payment.",
          reservationExpiryNotice: "If payment is not completed within 10 minutes, the temporary reservation expires and the seat becomes available again.",
          reservationExpiredText: "Your temporary seat reservation has expired and the seat has been released. Please return to Browse Trips to select a trip again.",
          timeRemainingLabel: "Time Remaining",
          summaryHeading: "Booking Summary",
          directionOutbound: "Outbound Trip",
          directionReturn: "Return Trip",
          univLabel: "University / Destination",
          sampleUniv: "[University Campus Placeholder]",
          routeLabel: "Bus Route",
          sampleRoute: "[Sample Route Name A]",
          dateLabel: "Travel Date",
          sampleDate: "[Travel Date Placeholder]",
          ticketPriceLabel: "Ticket Price",
          depTimeLabel: "Departure Time",
          sampleDepTime: "[Departure Time]",
          arrTimeLabel: "Arrival Time",
          sampleArrTime: "[Arrival Time]",
          depPointLabel: "Departure Location",
          sampleDepPoint: "[Departure Location]",
          arrPointLabel: "Arrival Location",
          sampleArrPoint: "[Arrival Location]",
          paymentHeading: "Mock Payment",
          paymentSummaryBadge: "Payment Summary",
          paymentMethodLabel: "Payment Method",
          paymentMethodValue: "Mock Payment",
          ticketPriceRowLabel: "Ticket Price",
          samplePrice: "[Ticket Price]",
          totalAmountLabel: "Total Amount",
          mockOutcomeLabel: "Mock Payment Outcome",
          mockPaymentBadge: "Mock Payment — No Real Money Charged",
          outcomeSuccessOpt: "Success",
          outcomeFailOpt: "Failure",
          mockPaymentTrialNotice: "This is a simulated payment process used during the MVP testing period. No real money is collected.",
          paymentNotice: "A digital ticket and separate QR Code for this trip leg are generated and added to My Tickets only after successful payment. If payment fails, no valid ticket is issued.",
          payNowBtn: "Pay Now",
          cancelBtn: "Cancel",
          cancellationPolicyNote: "Bookings can be cancelled or modified within 30 minutes of booking, provided the trip has not departed.",
          successTitle: "Payment Successful!",
          successDesc: "Your booking payment status is now successful. A separate digital ticket and QR Code have been generated for this trip leg and are now available in My Tickets.",
          qrIssuedBadge: "Digital QR Ticket",
          viewMyTicketBtn: "View My Ticket",
          bookAnotherBtn: "Book Another Trip",
          failedTitle: "Payment Failed",
          failedDesc: "Your payment could not be completed. No ticket has been issued, and your temporarily reserved seat has been released.",
          tryAgainBtn: "Try Again",
          visualTitle: "Instant Digital Bus Ticket",
          visualDesc: "Every completed MASAR booking generates an independent digital QR ticket for your selected bus trip.",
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
          topBarTitle: "مراجعة الحجز والدفع",
          studentNamePlaceholder: "[اسم الطالب]",
          toggleLabel: "English",
          backToTrips: "العودة إلى استعراض الرحلات",
          pageTitle: "مراجعة الحجز والدفع",
          pageSubtitle: "راجع تفاصيل رحلتك المختارة وأكمل عملية الدفع بأمان.",
          reservationTitle: "حجز مقعد مؤقت",
          reservationNotice: "تم حجز مقعدك المختار مؤقتاً لمدة 10 دقائق ريثما تكمل عملية الدفع.",
          reservationExpiryNotice: "إذا لم يكتمل الدفع خلال 10 دقائق، ينتهي الحجز المؤقت ويعود المقعد متاحاً للحجز مجدداً.",
          reservationExpiredText: "انتهت مدة الحجز المؤقت وتم تحرير المقعد. يرجى العودة إلى استعراض الرحلات لاختيار رحلة جديدة.",
          timeRemainingLabel: "الوقت المتبقي",
          summaryHeading: "ملخص الحجز",
          directionOutbound: "رحلة الذهاب",
          directionReturn: "رحلة العودة",
          univLabel: "الجامعة / الوجهة",
          sampleUniv: "[وجهة الحرم الجامعي - نص تجريبي]",
          routeLabel: "مسار الحافلة",
          sampleRoute: "[اسم المسار التجريبي أ]",
          dateLabel: "تاريخ الرحلة",
          sampleDate: "[تاريخ الرحلة]",
          ticketPriceLabel: "سعر التذكرة",
          depTimeLabel: "وقت المغادرة",
          sampleDepTime: "[وقت المغادرة]",
          arrTimeLabel: "وقت الوصول",
          sampleArrTime: "[وقت الوصول]",
          depPointLabel: "نقطة الانطلاق",
          sampleDepPoint: "[نقطة الانطلاق]",
          arrPointLabel: "وجهة الوصول",
          sampleArrPoint: "[وجهة الوصول]",
          paymentHeading: "الدفع التجريبي",
          paymentSummaryBadge: "ملخص الدفع",
          paymentMethodLabel: "طريقة الدفع",
          paymentMethodValue: "دفع تجريبي (Mock Payment)",
          ticketPriceRowLabel: "سعر التذكرة",
          samplePrice: "[سعر التذكرة]",
          totalAmountLabel: "المبلغ الإجمالي",
          mockOutcomeLabel: "نتيجة الدفع التجريبي",
          mockPaymentBadge: "دفع تجريبي — لا يتم خصم أموال حقيقية",
          outcomeSuccessOpt: "نجاح",
          outcomeFailOpt: "فشل",
          mockPaymentTrialNotice: "هذه عملية دفع محاكاة تُستخدم خلال فترة اختبار النسخة الأولية (MVP). لن يتم تحصيل أي أموال حقيقية.",
          paymentNotice: "يتم إنشاء تذكرة رقمية ورمز QR منفصل لهذه الرحلة وإضافتها إلى تذاكري فقط بعد نجاح الدفع. في حال فشل الدفع، لا يتم إصدار تذكرة صالحة.",
          payNowBtn: "ادفع الآن",
          cancelBtn: "إلغاء",
          cancellationPolicyNote: "يمكن إلغاء الحجوزات أو تعديلها خلال 30 دقيقة من وقت الحجز، بشرط ألا تكون الرحلة قد انطلقت.",
          successTitle: "تم الدفع بنجاح!",
          successDesc: "أصبحت حالة الدفع لحجزك ناجحة الآن. تم إنشاء تذكرة رقمية ورمز QR منفصل لهذه الرحلة وأصبحت متاحة الآن في تذاكري.",
          qrIssuedBadge: "تذكرة QR رقمية",
          viewMyTicketBtn: "عرض تذكرتي",
          bookAnotherBtn: "حجز رحلة أخرى",
          failedTitle: "فشل الدفع",
          failedDesc: "تعذر إتمام عملية الدفع. لم يتم إصدار أي تذكرة، وتم تحرير المقعد المحجوز مؤقتاً.",
          tryAgainBtn: "إعادة المحاولة",
          visualTitle: "تذكرة حافلة رقمية فورية",
          visualDesc: "كل حجز مكتمل عبر مسار يُصدر تذكرة QR رقمية مستقلة لرحلة الحافلة المختارة.",
          footerCopy: "© 2026 مسار (MASAR). منصة حجز وإدارة تذاكر حافلات الجامعة.",
          privacyLink: "سياسة الخصوصية",
          helpLink: "الدعم"
        }
      };

      let currentLang = "en";
      let mockOutcome = "success";
      let remainingSeconds = 600;
      let timerHandle = null;
      let selectedTrip = null;

      const htmlEl = document.documentElement;
      const langToggleBtn = document.getElementById("langToggleBtn");
      const langToggleLabel = document.getElementById("langToggleLabel");
      const mobileMenuBtn = document.getElementById("mobileMenuBtn");
      const mobileMenuIcon = document.getElementById("mobileMenuIcon");
      const mobileNavDrawer = document.getElementById("mobileNavDrawer");
      const profileMenuBtn = document.getElementById("profileMenuBtn");
      const profileMenuDropdown = document.getElementById("profileMenuDropdown");
      const bookingReviewSection = document.getElementById("bookingReviewSection");
      const paymentSuccessPanel = document.getElementById("paymentSuccessPanel");
      const paymentFailedPanel = document.getElementById("paymentFailedPanel");
      const countdownTimer = document.getElementById("countdownTimer");
      const reservationExpiryNote = document.getElementById("reservationExpiryNote");
      const payNowBtn = document.getElementById("payNowBtn");
      const tryAgainBtn = document.getElementById("tryAgainBtn");
      const outcomeSuccessBtn = document.getElementById("outcomeSuccessBtn");
      const outcomeFailBtn = document.getElementById("outcomeFailBtn");

      const summaryDirectionBadge = document.getElementById("summaryDirectionBadge");
      const summaryUniversity = document.getElementById("summaryUniversity");
      const summaryRoute = document.getElementById("summaryRoute");
      const summaryDate = document.getElementById("summaryDate");
      const summaryTicketPrice = document.getElementById("summaryTicketPrice");
      const summaryDepTime = document.getElementById("summaryDepTime");
      const summaryArrTime = document.getElementById("summaryArrTime");
      const summaryDepLoc = document.getElementById("summaryDepLoc");
      const summaryArrLoc = document.getElementById("summaryArrLoc");
      const paymentTicketPrice = document.getElementById("paymentTicketPrice");
      const paymentTotalAmount = document.getElementById("paymentTotalAmount");
      const issuedTicketRoute = document.getElementById("issuedTicketRoute");
      const issuedTicketMeta = document.getElementById("issuedTicketMeta");

      function loadSelectedTrip() {
        const params = new URLSearchParams(window.location.search);
        if (params.has("route")) {
          selectedTrip = {
            direction: params.get("direction") || "outbound",
            university: params.get("university"),
            route: params.get("route"),
            date: params.get("date"),
            depTime: params.get("depTime"),
            arrTime: params.get("arrTime"),
            depLoc: params.get("depLoc"),
            arrLoc: params.get("arrLoc"),
            price: params.get("price"),
            lang: params.get("lang") || "en"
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
        const dirSpan = summaryDirectionBadge.querySelector("span");
        if (dirSpan) {
          const dirKey = selectedTrip.direction === "return" ? "directionReturn" : "directionOutbound";
          dirSpan.setAttribute("data-i18n", dirKey);
          dirSpan.textContent = dict[dirKey];
        }
        if (selectedTrip.university) summaryUniversity.textContent = selectedTrip.university;
        if (selectedTrip.route) {
          summaryRoute.textContent = selectedTrip.route;
          issuedTicketRoute.textContent = selectedTrip.route;
        }
        if (selectedTrip.date) summaryDate.textContent = selectedTrip.date;
        if (selectedTrip.depTime) summaryDepTime.textContent = selectedTrip.depTime;
        if (selectedTrip.arrTime) summaryArrTime.textContent = selectedTrip.arrTime;
        if (selectedTrip.depLoc) summaryDepLoc.textContent = selectedTrip.depLoc;
        if (selectedTrip.arrLoc) summaryArrLoc.textContent = selectedTrip.arrLoc;
        if (selectedTrip.price) {
          summaryTicketPrice.textContent = selectedTrip.price;
          paymentTicketPrice.textContent = selectedTrip.price;
          paymentTotalAmount.textContent = selectedTrip.price;
        }
        if (selectedTrip.date && selectedTrip.depTime) {
          issuedTicketMeta.textContent = `${selectedTrip.date} · ${selectedTrip.depTime}`;
        }
      }

      function formatCountdown(secs) {
        const m = String(Math.floor(secs / 60)).padStart(2, "0");
        const s = String(secs % 60).padStart(2, "0");
        return `${m}:${s}`;
      }

      function startReservationTimer() {
        if (timerHandle) clearInterval(timerHandle);
        remainingSeconds = 600;
        countdownTimer.textContent = formatCountdown(remainingSeconds);
        payNowBtn.disabled = false;
        payNowBtn.classList.remove("opacity-50", "cursor-not-allowed");

        timerHandle = setInterval(() => {
          remainingSeconds = Math.max(0, remainingSeconds - 1);
          countdownTimer.textContent = formatCountdown(remainingSeconds);
          if (remainingSeconds === 0) {
            clearInterval(timerHandle);
            payNowBtn.disabled = true;
            payNowBtn.classList.add("opacity-50", "cursor-not-allowed");
            reservationExpiryNote.textContent = translations[currentLang].reservationExpiredText;
          }
        }, 1000);
      }

      function setMockOutcome(outcome) {
        mockOutcome = outcome;
        const isSuccess = outcome === "success";
        outcomeSuccessBtn.setAttribute("aria-pressed", String(isSuccess));
        outcomeFailBtn.setAttribute("aria-pressed", String(!isSuccess));
        outcomeSuccessBtn.className = isSuccess
          ? "px-gutter-md py-1 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors"
          : "px-gutter-md py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors";
        outcomeFailBtn.className = !isSuccess
          ? "px-gutter-md py-1 rounded-full text-label-sm bg-light-error text-light-on-primary transition-colors"
          : "px-gutter-md py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors";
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

      listen(outcomeSuccessBtn, "click", () => setMockOutcome("success"));
      listen(outcomeFailBtn, "click", () => setMockOutcome("failure"));

      listen(payNowBtn, "click", () => {
        if (remainingSeconds === 0) return;
        bookingReviewSection.hidden = true;
        if (mockOutcome === "success") {
          paymentFailedPanel.hidden = true;
          paymentSuccessPanel.hidden = false;
          if (timerHandle) clearInterval(timerHandle);
          const booking = { ...(selectedTrip || {
            route: summaryRoute.textContent, university: summaryUniversity.textContent,
            date: summaryDate.textContent, depTime: summaryDepTime.textContent,
            depLoc: summaryDepLoc.textContent, arrLoc: summaryArrLoc.textContent,
            price: summaryTicketPrice.textContent, direction: "outbound"
          }), status: "valid", reference: "DEMO-" + Date.now().toString(36).toUpperCase(),
            createdAt: new Date().toISOString().slice(0, 10), lang: currentLang };
          sessionStorage.setItem("masarDemoBooking", JSON.stringify(booking));
          sessionStorage.setItem("masarSelectedTrip", JSON.stringify(booking));
          issuedTicketCode.textContent = booking.reference;

        } else {
          paymentSuccessPanel.hidden = true;
          paymentFailedPanel.hidden = false;
        }
      });

      listen(tryAgainBtn, "click", () => {
        paymentFailedPanel.hidden = true;
        paymentSuccessPanel.hidden = true;
        bookingReviewSection.hidden = false;
        startReservationTimer();
      });

      loadSelectedTrip();
      if (selectedTrip && selectedTrip.lang === "ar") {
        applyLanguage("ar");
      } else {
        hydrateTripDetails();
      }
      startReservationTimer();
    
  applyLanguage(getLanguage());

}
