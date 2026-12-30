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

      // Scanner visual state switching
      const stateTabs = document.querySelectorAll('.scanner-state-tab');
      const stateMap = {
        ready: document.getElementById('stateReady'),
        scanning: document.getElementById('stateScanning'),
        permission: document.getElementById('statePermission'),
        denied: document.getElementById('stateDenied'),
        error: document.getElementById('stateError'),
        verifying: document.getElementById('stateVerifying')
      };

      function setScannerState(stateKey) {
        Object.keys(stateMap).forEach((key) => {
          const panel = stateMap[key];
          if (panel) {
            if (key === stateKey) {
              panel.removeAttribute('hidden');
            } else {
              panel.setAttribute('hidden', '');
            }
          }
        });

        stateTabs.forEach((tab) => {
          const isSelected = tab.getAttribute('data-scanner-state') === stateKey;
          tab.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
          tab.className = isSelected
            ? 'scanner-state-tab px-3 py-1.5 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors whitespace-nowrap'
            : 'scanner-state-tab px-3 py-1.5 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap';
        });
      }

      stateTabs.forEach((tab) => {
        listen(tab, 'click', () => {
          const key = tab.getAttribute('data-scanner-state');
          if (key) setScannerState(key);
        });
      });

      const startCameraBtn = document.getElementById('startCameraBtn');
      const allowCameraBtn = document.getElementById('allowCameraBtn');
      const tryAgainDeniedBtn = document.getElementById('tryAgainDeniedBtn');
      const retryCameraBtn = document.getElementById('retryCameraBtn');
      const simulateDetectBtn = document.getElementById('simulateDetectBtn');

      if (startCameraBtn) listen(startCameraBtn, 'click', () => setScannerState('scanning'));
      if (allowCameraBtn) listen(allowCameraBtn, 'click', () => setScannerState('scanning'));
      if (tryAgainDeniedBtn) listen(tryAgainDeniedBtn, 'click', () => setScannerState('permission'));
      if (retryCameraBtn) listen(retryCameraBtn, 'click', () => setScannerState('scanning'));
      if (simulateDetectBtn) listen(simulateDetectBtn, 'click', () => setScannerState('verifying'));

      // Bilingual EN <-> AR translation dictionary
      const i18n = {
        en: {
          brandName: 'MASAR',
          operatorPortalLabel: 'Operator Portal',
          topBarTitle: 'QR Ticket Scanner',
          previewRoleLabel: 'Preview Role:',
          roleOwner: 'Bus Owner',
          roleEmployee: 'Driver',
          navDashboard: 'Dashboard',
          navAssignedTrips: 'My Assigned Trips',
          navPassengerLists: 'Passenger Lists',
          navQrScanner: 'QR Scanner',
          navValidationHistory: 'Validation History',
          signOut: 'Sign Out',
          operatorNamePlaceholder: '[Operator Name]',
          backToTrips: 'Back to My Assigned Trips',
          pageTitle: 'QR Ticket Scanner',
          authorizedBadge: 'Authorized Operator',
          pageSubtitle: "Scan a passenger's digital ticket to verify its validity before boarding.",
          currentTripHeading: 'Checking Tickets for This Trip',
          viewPassengerListLink: 'View Passenger List',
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
          tabReady: 'Camera Ready',
          tabScanning: 'Scanning',
          tabPermission: 'Permission Required',
          tabDenied: 'Access Denied',
          tabError: 'Camera Error',
          tabVerifying: 'Verifying',
          cameraStandby: 'Camera Standby',
          scanInstruction: "Position the passenger's QR ticket inside the frame to scan it.",
          startCameraBtn: 'Start Camera',
          liveFeedLabel: 'Live Camera',
          lookingForQr: 'Looking for a QR ticket...',
          simulateDetectBtn: 'Simulate QR Detected',
          permTitle: 'Camera Permission Required',
          permDesc: 'Allow camera access to scan passenger QR tickets.',
          allowCameraBtn: 'Allow Camera Access',
          deniedTitle: 'Camera Access Denied',
          deniedDesc: 'Camera access is blocked. Please enable camera permissions in your browser settings and try again.',
          tryAgainBtn: 'Try Again',
          errorTitle: 'Camera Error',
          errorDesc: "We couldn't start the camera. Please check your device and try again.",
          retryCameraBtn: 'Retry Camera',
          verifyingTitle: 'Verifying Ticket...',
          verifyingDesc: 'QR codes carry booking & trip identifiers without sensitive personal data. The backend validates the ticket, selected trip, operator authorization, status, and validation period before marking it Used.',
          viewValidationResultBtn: 'View Validation Result',
          supportedOutcomesLabel: 'Preview validation outcomes on the Result page:',
          outValid: 'Valid ticket',
          outUsed: 'Already used',
          outInvalid: 'Invalid ticket',
          outExpired: 'Expired ticket',
          outCancelled: 'Cancelled ticket',
          outWrongTrip: 'Wrong trip',
          outUnauthorized: 'Unauthorized operator',
          footerCopy: '© 2026 MASAR. Operator Portal — University Bus Operations.',
          footerPrivacy: 'Privacy Policy',
          footerSupport: 'Support'
        },
        ar: {
          brandName: 'مسار',
          operatorPortalLabel: 'بوابة المشغل',
          topBarTitle: 'ماسح تذاكر QR',
          previewRoleLabel: 'معاينة الدور:',
          roleOwner: 'مالك الحافلة',
          roleEmployee: 'سائق',
          navDashboard: 'لوحة التحكم',
          navAssignedTrips: 'الرحلات المسندة إليّ',
          navPassengerLists: 'قوائم الركاب',
          navQrScanner: 'ماسح رمز QR',
          navValidationHistory: 'سجل التحقق',
          signOut: 'تسجيل الخروج',
          operatorNamePlaceholder: '[اسم المشغل]',
          backToTrips: 'العودة إلى الرحلات المسندة إليّ',
          pageTitle: 'ماسح تذاكر QR',
          authorizedBadge: 'مشغل معتمد',
          pageSubtitle: 'امسح التذكرة الرقمية للراكب للتحقق من صلاحيتها قبل الصعود.',
          currentTripHeading: 'التحقق من تذاكر هذه الرحلة',
          viewPassengerListLink: 'عرض قائمة الركاب',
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
          tabReady: 'الكاميرا جاهزة',
          tabScanning: 'جاري المسح',
          tabPermission: 'مطلوب الإذن',
          tabDenied: 'تم رفض الوصول',
          tabError: 'خطأ في الكاميرا',
          tabVerifying: 'جاري التحقق',
          cameraStandby: 'الكاميرا في وضع الاستعداد',
          scanInstruction: 'ضع رمز QR الخاص بتذكرة الراكب داخل الإطار لمسحه.',
          startCameraBtn: 'تشغيل الكاميرا',
          liveFeedLabel: 'كاميرا مباشرة',
          lookingForQr: 'جاري البحث عن تذكرة QR...',
          simulateDetectBtn: 'محاكاة اكتشاف رمز QR',
          permTitle: 'مطلوب إذن الكاميرا',
          permDesc: 'اسمح بالوصول إلى الكاميرا لمسح تذاكر QR الخاصة بالركاب.',
          allowCameraBtn: 'السماح بالوصول للكاميرا',
          deniedTitle: 'تم رفض الوصول إلى الكاميرا',
          deniedDesc: 'تم حظر الوصول إلى الكاميرا. يرجى تفعيل أذونات الكاميرا في إعدادات المتصفح والمحاولة مرة أخرى.',
          tryAgainBtn: 'حاول مرة أخرى',
          errorTitle: 'خطأ في الكاميرا',
          errorDesc: 'تعذر تشغيل الكاميرا. يرجى التحقق من جهازك والمحاولة مرة أخرى.',
          retryCameraBtn: 'إعادة تشغيل الكاميرا',
          verifyingTitle: 'جاري التحقق من التذكرة...',
          verifyingDesc: 'تحمل رموز QR معرفات الحجز والرحلة دون بيانات شخصية حساسة. يتحقق الخادم من التذكرة والرحلة وصلاحية المشغل قبل تحديثها إلى مستخدمة.',
          viewValidationResultBtn: 'عرض نتيجة التحقق',
          supportedOutcomesLabel: 'معاينة نتائج التحقق في صفحة النتيجة:',
          outValid: 'تذكرة صالحة',
          outUsed: 'مستخدمة مسبقاً',
          outInvalid: 'تذكرة غير صالحة',
          outExpired: 'تذكرة منتهية الصلاحية',
          outCancelled: 'تذكرة ملغاة',
          outWrongTrip: 'رحلة خاطئة',
          outUnauthorized: 'مشغل غير مصرح له',
          footerCopy: '© 2026 مسار. بوابة المشغل — عمليات الحافلات الجامعية.',
          footerPrivacy: 'سياسة الخصوصية',
          footerSupport: 'الدعم'
        }
      };

      const langToggleBtn = document.getElementById('langToggleBtn');
      const langToggleLabel = document.getElementById('langToggleLabel');
      const roleSwitchBtns = document.querySelectorAll('.role-switch-btn');
      let currentLang = 'en';

      function setRole(role) {
        syncRole(role);
        const isOwner = role === 'owner';
        document.querySelectorAll('[data-owner-only="true"]').forEach((el) => {
          if (isOwner) el.removeAttribute('hidden');
          else el.setAttribute('hidden', '');
        });
        roleSwitchBtns.forEach((btn) => {
          const active = btn.getAttribute('data-role') === role;
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          btn.className = active
            ? 'role-switch-btn px-2.5 py-1 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors'
            : 'role-switch-btn px-2.5 py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors';
        });
      }

      roleSwitchBtns.forEach((btn) => {
        listen(btn, 'click', () => {
          const role = btn.getAttribute('data-role');
          if (role) setRole(role);
        });
      });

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

      // Hydrate selected trip context from URL query params
      const params = new URLSearchParams(window.location.search);
      const tripRefParam = params.get('tripRef');
      const routeParam = params.get('route');
      if (tripRefParam) {
        const tripRefEl = document.querySelector('[data-i18n="tripRefValue"]');
        if (tripRefEl) tripRefEl.textContent = tripRefParam;
      }
      if (routeParam) {
        const routeEl = document.querySelector('[data-i18n="routeValue"]');
        if (routeEl) routeEl.textContent = routeParam;
      }
    
  setLanguage(getLanguage());

  setRole(getRole());

}
