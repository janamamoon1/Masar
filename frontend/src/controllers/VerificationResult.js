// Scoped preview interactions migrated from the provided Stitch export.
// API-backed behavior belongs in services; this controller is only the UI demo.
export default function init({ document, listen, setTimeout, setInterval, clearTimeout, clearInterval, syncLanguage, getLanguage, syncRole, getRole, sessionStorage }) {

      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      const mobileMenuIcon = document.getElementById('mobileMenuIcon');
      const mobileNavDrawer = document.getElementById('mobileNavDrawer');

      if (mobileMenuBtn && mobileNavDrawer) {
        listen(mobileMenuBtn, 'click', () => {
          const isHidden = mobileNavDrawer.hasAttribute('hidden');
          if (isHidden) {
            mobileNavDrawer.removeAttribute('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', 'true');
            if (mobileMenuIcon) mobileMenuIcon.textContent = 'close';
          } else {
            mobileNavDrawer.setAttribute('hidden', '');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            if (mobileMenuIcon) mobileMenuIcon.textContent = 'menu';
          }
        });
      }

      // 7 Validation Result state switcher
      const stateTabs = document.querySelectorAll('.result-state-tab');
      const statePanels = {
        valid: document.getElementById('resultValid'),
        used: document.getElementById('resultUsed'),
        invalid: document.getElementById('resultInvalid'),
        expired: document.getElementById('resultExpired'),
        cancelled: document.getElementById('resultCancelled'),
        'wrong-trip': document.getElementById('resultWrongTrip'),
        unauthorized: document.getElementById('resultUnauthorized')
      };

      function setResultState(stateKey) {
        Object.keys(statePanels).forEach((key) => {
          const panel = statePanels[key];
          if (panel) {
            if (key === stateKey) {
              panel.removeAttribute('hidden');
            } else {
              panel.setAttribute('hidden', '');
            }
          }
        });

        stateTabs.forEach((tab) => {
          const isSelected = tab.getAttribute('data-result-state') === stateKey;
          tab.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
          tab.className = isSelected
            ? 'result-state-tab px-3 py-1.5 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors whitespace-nowrap'
            : 'result-state-tab px-3 py-1.5 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap';
        });
      }

      stateTabs.forEach((tab) => {
        listen(tab, 'click', () => {
          const key = tab.getAttribute('data-result-state');
          if (key) setResultState(key);
        });
      });

      // Bilingual EN <-> AR translation dictionary
      const i18n = {
        en: {
          brandName: 'MASAR',
          operatorPortalLabel: 'Operator Portal',
          topBarTitle: 'Ticket Verification Result',
          navDashboard: 'Dashboard',
          navAssignedTrips: 'My Assigned Trips',
          navPassengerLists: 'Passenger Lists',
          navQrScanner: 'QR Scanner',
          navValidationHistory: 'Validation History',
          signOut: 'Sign Out',
          operatorNamePlaceholder: '[Operator Name]',
          backToScanner: 'Back to QR Scanner',
          pageTitle: 'Ticket Verification Result',
          pageSubtitle: 'View the result of the scanned passenger ticket.',
          currentTripHeading: 'Checking Against Selected Trip',
          authorizedOperatorBadge: 'Authorized Operator',
          tripRefLabel: 'Trip Reference',
          tripRefValue: '[Trip Ref A]',
          universityLabel: 'University',
          universityValue: '[University Campus]',
          routeLabel: 'Route / Destination',
          routeValue: '[Route Name A]',
          travelDateLabel: 'Travel Date',
          travelDateValue: '[Travel Date]',
          departureLabel: 'Departure Time',
          departureValue: '[Time]',
          tabValid: 'Valid',
          tabUsed: 'Already Used',
          tabInvalid: 'Invalid',
          tabExpired: 'Expired',
          tabCancelled: 'Cancelled',
          tabWrongTrip: 'Wrong Trip',
          tabUnauthorized: 'Access Denied',
          badgeUsedNow: 'Ticket Status Updated to Used',
          validTitle: 'Valid Ticket',
          validDesc: 'This ticket is valid for the selected trip. Passenger verification was successful.',
          passengerNameLabel: 'Passenger Name',
          samplePassengerName: 'Layla Al-Rashid',
          ticketRefLabel: 'Ticket Reference',
          seatNumberLabel: 'Seat Number',
          verificationTimeLabel: 'Verification Time',
          sampleVerificationTime: '[Verification Time]',
          scanNextTicket: 'Scan Next Ticket',
          usedTitle: 'Ticket Already Used',
          usedDesc: 'This ticket has already been successfully scanned and cannot be used again.',
          prevVerificationLabel: 'Previous Verification',
          prevVerificationTime: '[Previous Scan Time]',
          invalidTitle: 'Invalid Ticket',
          invalidDesc: 'This QR code does not match a valid MASAR ticket.',
          expiredTitle: 'Ticket Expired',
          expiredDesc: 'This ticket is outside its permitted validation period.',
          expiredStatusLabel: 'Validation Window',
          expiredStatusVal: 'Expired',
          cancelledTitle: 'Ticket Cancelled',
          cancelledDesc: 'This ticket has been cancelled and cannot be used for boarding.',
          cancelledStatusLabel: 'Ticket Status',
          cancelledStatusVal: 'Cancelled',
          wrongTripTitle: 'Wrong Trip',
          wrongTripDesc: 'This ticket belongs to a different trip. Please check the selected trip before continuing.',
          selectedTripLabel: 'Selected Trip',
          selectedTripVal: '[Trip Ref A] · [Route Name A]',
          ticketTripLabel: "Ticket's Associated Trip",
          ticketTripVal: '[Trip Ref B] · [Route Name B]',
          unauthorizedBadge: 'Unauthorized Operator',
          unauthorizedTitle: 'Access Denied',
          unauthorizedDesc: 'You are not authorized to verify tickets for this trip.',
          backToTripsBtn: 'Back to My Assigned Trips',
          footerCopy: '© 2026 MASAR. Operator Portal — University Bus Operations.',
          footerPrivacy: 'Privacy Policy',
          footerSupport: 'Support'
        },
        ar: {
          brandName: 'مسار',
          operatorPortalLabel: 'بوابة المشغل',
          topBarTitle: 'نتيجة التحقق من التذكرة',
          navDashboard: 'لوحة التحكم',
          navAssignedTrips: 'الرحلات المسندة إليّ',
          navPassengerLists: 'قوائم الركاب',
          navQrScanner: 'ماسح رمز QR',
          navValidationHistory: 'سجل التحقق',
          signOut: 'تسجيل الخروج',
          operatorNamePlaceholder: '[اسم المشغل]',
          backToScanner: 'العودة إلى ماسح QR',
          pageTitle: 'نتيجة التحقق من التذكرة',
          pageSubtitle: 'عرض نتيجة مسح تذكرة الراكب.',
          currentTripHeading: 'التحقق مقابل الرحلة المحددة',
          authorizedOperatorBadge: 'مشغل معتمد',
          tripRefLabel: 'مرجع الرحلة',
          tripRefValue: '[مرجع الرحلة أ]',
          universityLabel: 'الجامعة',
          universityValue: '[الحرم الجامعي]',
          routeLabel: 'المسار / الوجهة',
          routeValue: '[اسم المسار أ]',
          travelDateLabel: 'تاريخ السفر',
          travelDateValue: '[تاريخ السفر]',
          departureLabel: 'وقت المغادرة',
          departureValue: '[الوقت]',
          tabValid: 'صالحة',
          tabUsed: 'مستخدمة مسبقاً',
          tabInvalid: 'غير صالحة',
          tabExpired: 'منتهية الصلاحية',
          tabCancelled: 'ملغاة',
          tabWrongTrip: 'رحلة خاطئة',
          tabUnauthorized: 'تم رفض الوصول',
          badgeUsedNow: 'تم تحديث حالة التذكرة إلى مستخدمة',
          validTitle: 'تذكرة صالحة',
          validDesc: 'هذه التذكرة صالحة للرحلة المحددة. تم التحقق من الراكب بنجاح.',
          passengerNameLabel: 'اسم الراكب',
          samplePassengerName: 'ليلى الراشد',
          ticketRefLabel: 'مرجع التذكرة',
          seatNumberLabel: 'رقم المقعد',
          verificationTimeLabel: 'وقت التحقق',
          sampleVerificationTime: '[وقت التحقق]',
          scanNextTicket: 'مسح التذكرة التالية',
          usedTitle: 'التذكرة مستخدمة مسبقاً',
          usedDesc: 'تم مسح هذه التذكرة بنجاح مسبقاً ولا يمكن استخدامها مرة أخرى.',
          prevVerificationLabel: 'التحقق السابق',
          prevVerificationTime: '[وقت المسح السابق]',
          invalidTitle: 'تذكرة غير صالحة',
          invalidDesc: 'رمز QR هذا لا يطابق تذكرة مسار صالحة.',
          expiredTitle: 'تذكرة منتهية الصلاحية',
          expiredDesc: 'هذه التذكرة خارج فترة التحقق المسموح بها.',
          expiredStatusLabel: 'فترة التحقق',
          expiredStatusVal: 'منتهية الصلاحية',
          cancelledTitle: 'تذكرة ملغاة',
          cancelledDesc: 'تم إلغاء هذه التذكرة ولا يمكن استخدامها للصعود.',
          cancelledStatusLabel: 'حالة التذكرة',
          cancelledStatusVal: 'ملغاة',
          wrongTripTitle: 'رحلة خاطئة',
          wrongTripDesc: 'تخص هذه التذكرة رحلة أخرى. يرجى التحقق من الرحلة المحددة قبل المتابعة.',
          selectedTripLabel: 'الرحلة المحددة',
          selectedTripVal: '[مرجع الرحلة أ] · [اسم المسار أ]',
          ticketTripLabel: 'رحلة التذكرة',
          ticketTripVal: '[مرجع الرحلة ب] · [اسم المسار ب]',
          unauthorizedBadge: 'مشغل غير مصرح له',
          unauthorizedTitle: 'تم رفض الوصول',
          unauthorizedDesc: 'أنت غير مصرح لك بالتحقق من تذاكر هذه الرحلة.',
          backToTripsBtn: 'العودة إلى الرحلات المسندة إليّ',
          footerCopy: '© 2026 مسار. بوابة المشغل — عمليات الحافلات الجامعية.',
          footerPrivacy: 'سياسة الخصوصية',
          footerSupport: 'الدعم'
        }
      };

      const langToggleBtn = document.getElementById('langToggleBtn');
      const langToggleLabel = document.getElementById('langToggleLabel');
      let currentLang = 'en';

      function setLanguage(lang) {
        syncLanguage(lang);
        currentLang = lang;
        const html = document.documentElement;
        html.setAttribute('lang', lang);
        html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        if (langToggleLabel) langToggleLabel.textContent = lang === 'ar' ? 'English' : 'العربية';

        const dict = i18n[lang];
        document.querySelectorAll('[data-i18n]').forEach((el) => {
          const key = el.getAttribute('data-i18n');
          if (dict[key] !== undefined) el.textContent = dict[key];
        });
      }

      if (langToggleBtn) {
        listen(langToggleBtn, 'click', () => {
          setLanguage(currentLang === 'en' ? 'ar' : 'en');
        });
      }

      // Hydrate initial state and trip context from URL query params
      const params = new URLSearchParams(window.location.search);
      const stateParam = params.get('state');
      if (stateParam && statePanels[stateParam]) {
        setResultState(stateParam);
      }
      const tripRefParam = params.get('tripRef');
      if (tripRefParam) {
        const tripRefEl = document.querySelector('[data-i18n="tripRefValue"]');
        if (tripRefEl) tripRefEl.textContent = tripRefParam;
      }
    
  setLanguage(getLanguage());

}
