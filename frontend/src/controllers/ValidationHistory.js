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

      const tripSelect = document.getElementById('tripFilterSelect');
      const statusSelect = document.getElementById('statusFilterSelect');
      const searchInput = document.getElementById('historySearchInput');
      const tableRows = document.querySelectorAll('.history-row');
      const mobileCards = document.querySelectorAll('.history-mobile-card');
      const recordsShownCount = document.getElementById('recordsShownCount');

      const tableSection = document.getElementById('historyTableSection');
      const loadingSection = document.getElementById('historyLoadingSection');
      const errorSection = document.getElementById('historyErrorSection');
      const emptySection = document.getElementById('historyEmptySection');
      const viewBtns = document.querySelectorAll('.history-view-btn');
      const retryHistoryBtn = document.getElementById('retryHistoryBtn');
      const resetHistoryBtn = document.getElementById('resetHistoryBtn');

      let currentViewState = 'records';

      function setViewState(state) {
        currentViewState = state;
        viewBtns.forEach((b) => {
          const isSelected = b.getAttribute('data-view-state') === state;
          b.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
          b.className = isSelected
            ? 'history-view-btn px-3 py-1 rounded-full text-label-sm bg-light-purple text-light-on-purple transition-colors'
            : 'history-view-btn px-3 py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors';
        });

        tableSection.setAttribute('hidden', '');
        loadingSection.setAttribute('hidden', '');
        errorSection.setAttribute('hidden', '');
        emptySection.setAttribute('hidden', '');

        if (state === 'loading') {
          loadingSection.removeAttribute('hidden');
        } else if (state === 'error') {
          errorSection.removeAttribute('hidden');
        } else if (state === 'empty') {
          emptySection.removeAttribute('hidden');
          if (recordsShownCount) recordsShownCount.textContent = '0';
        } else {
          applyFilters();
        }
      }

      function applyFilters() {
        if (currentViewState !== 'records') return;
        const trip = tripSelect ? tripSelect.value : 'all';
        const status = statusSelect ? statusSelect.value : 'all';
        const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
        let count = 0;

        tableRows.forEach((row) => {
          const matchesTrip = trip === 'all' || row.getAttribute('data-trip') === trip;
          const matchesStatus = status === 'all' || row.getAttribute('data-status') === status;
          const searchText = (row.getAttribute('data-search') || '') + ' ' + row.textContent.toLowerCase();
          const matchesSearch = !query || searchText.includes(query);
          if (matchesTrip && matchesStatus && matchesSearch) {
            row.removeAttribute('hidden');
            count++;
          } else {
            row.setAttribute('hidden', '');
          }
        });

        mobileCards.forEach((card) => {
          const matchesTrip = trip === 'all' || card.getAttribute('data-trip') === trip;
          const matchesStatus = status === 'all' || card.getAttribute('data-status') === status;
          const searchText = (card.getAttribute('data-search') || '') + ' ' + card.textContent.toLowerCase();
          const matchesSearch = !query || searchText.includes(query);
          if (matchesTrip && matchesStatus && matchesSearch) {
            card.removeAttribute('hidden');
          } else {
            card.setAttribute('hidden', '');
          }
        });

        if (recordsShownCount) recordsShownCount.textContent = String(count);

        if (count === 0) {
          tableSection.setAttribute('hidden', '');
          emptySection.removeAttribute('hidden');
        } else {
          tableSection.removeAttribute('hidden');
          emptySection.setAttribute('hidden', '');
        }
      }

      viewBtns.forEach((btn) => {
        listen(btn, 'click', () => {
          const s = btn.getAttribute('data-view-state') || 'records';
          setViewState(s);
        });
      });

      if (tripSelect) listen(tripSelect, 'change', () => setViewState('records'));
      if (statusSelect) listen(statusSelect, 'change', () => setViewState('records'));
      if (searchInput) listen(searchInput, 'input', () => setViewState('records'));
      if (retryHistoryBtn) listen(retryHistoryBtn, 'click', () => setViewState('records'));
      if (resetHistoryBtn) {
        listen(resetHistoryBtn, 'click', () => {
          if (tripSelect) tripSelect.value = 'all';
          if (statusSelect) statusSelect.value = 'all';
          if (searchInput) searchInput.value = '';
          setViewState('records');
        });
      }

      // Role-Based Access Control (Bus Owner vs Driver / Employee)
      const roleBtns = document.querySelectorAll('.role-switch-btn');
      const ownerOnlyEls = document.querySelectorAll('[data-owner-only="true"]');
      const accessDeniedSection = document.getElementById('accessDeniedSection');
      let currentRole = 'owner';

      function setRole(role) {
        syncRole(role);
        currentRole = role === 'employee' ? 'employee' : 'owner';
        roleBtns.forEach((btn) => {
          const isSelected = btn.getAttribute('data-role') === currentRole;
          btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
          btn.className = isSelected
            ? 'role-switch-btn px-2.5 py-1 rounded-full text-label-sm bg-light-primary text-light-on-primary transition-colors'
            : 'role-switch-btn px-2.5 py-1 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors';
        });

        if (currentRole === 'employee') {
          ownerOnlyEls.forEach((el) => el.setAttribute('hidden', ''));
          if (loadingSection) loadingSection.setAttribute('hidden', '');
          if (errorSection) errorSection.setAttribute('hidden', '');
          if (emptySection) emptySection.setAttribute('hidden', '');
          if (accessDeniedSection) accessDeniedSection.removeAttribute('hidden');
        } else {
          if (accessDeniedSection) accessDeniedSection.setAttribute('hidden', '');
          ownerOnlyEls.forEach((el) => el.removeAttribute('hidden'));
          setViewState(currentViewState);
        }
      }

      roleBtns.forEach((btn) => {
        listen(btn, 'click', () => {
          setRole(btn.getAttribute('data-role') || 'owner');
        });
      });

      // URL ?trip= hydration
      const urlParams = new URLSearchParams(window.location.search);
      const tripParam = urlParams.get('trip');
      if (tripParam && tripSelect) {
        const normalized = tripParam.trim().toLowerCase();
        if (normalized === 'trip-a' || normalized.includes('trip ref a')) {
          tripSelect.value = 'trip-a';
        } else if (normalized === 'trip-b' || normalized.includes('trip ref b')) {
          tripSelect.value = 'trip-b';
        } else if (normalized === 'trip-c' || normalized.includes('trip ref c')) {
          tripSelect.value = 'trip-c';
        }
        setViewState('records');
      }

      // Bilingual EN <-> AR translation dictionary
      const i18n = {
        en: {
          brandName: 'MASAR',
          operatorPortalLabel: 'Operator Portal',
          topBarTitle: 'Validation History',
          navDashboard: 'Dashboard',
          navAssignedTrips: 'My Assigned Trips',
          navPassengerLists: 'Passenger Lists',
          navQrScanner: 'QR Scanner',
          navValidationHistory: 'Validation History',
          signOut: 'Sign Out',
          previewRoleLabel: 'Preview Role:',
          roleOwner: 'Bus Owner',
          roleEmployee: 'Driver',
          operatorNamePlaceholder: '[Operator Name]',
          pageTitle: 'Validation History',
          readOnlyBadge: 'Assigned Trips · Read-Only',
          pageSubtitle: 'Review QR ticket scanning records and validation results for your assigned trips.',
          accessDeniedTitle: 'Access Denied',
          accessDeniedDesc: 'Validation History is restricted to authorized Bus Owners. Employees can scan tickets for their assigned trips using the QR Scanner.',
          goToScannerBtn: 'Open QR Scanner',
          statTotalScans: 'Total Scans',
          statTotalScansDesc: 'All scan attempts',
          statSuccess: 'Successful Validations',
          statSuccessDesc: 'Accepted on first scan',
          statAlreadyUsed: 'Already Used Tickets',
          statAlreadyUsedDesc: 'Duplicate scan attempts',
          statFailed: 'Failed Validations',
          statFailedDesc: 'Other rejected outcomes',
          filterTripLabel: 'Assigned Trip',
          optAllTrips: 'All Assigned Trips',
          optTripA: '[Trip Ref A] · [Route Name A]',
          optTripB: '[Trip Ref B] · [Route Name B]',
          optTripC: '[Trip Ref C] · [Route Name C]',
          filterDateLabel: 'Verification Date',
          filterStatusLabel: 'Validation Status',
          optAllStatuses: 'All Statuses',
          filterSearchLabel: 'Search Passenger or Ticket',
          searchPlaceholder: 'Name or ticket ref...',
          viewRecords: 'Records',
          viewLoading: 'Loading State',
          viewError: 'Error State',
          viewEmpty: 'Empty State',
          recordsShownLabel: 'records shown',
          colPassengerName: 'Passenger Name',
          colTicketRef: 'Ticket Reference',
          colSeatNumber: 'Seat Number',
          colTripRoute: 'Trip / Route',
          colDateTime: 'Verification Date & Time',
          colStatus: 'Validation Status',
          colRejectionReason: 'Rejection Reason',
          statusValid: 'Valid',
          statusAlreadyUsed: 'Already Used',
          statusInvalid: 'Invalid',
          statusExpired: 'Expired',
          statusCancelled: 'Cancelled',
          statusWrongTrip: 'Wrong Trip',
          statusUnauthorized: 'Unauthorized Operator',
          reasonNone: '—',
          reasonAlreadyUsed: 'Ticket already scanned earlier',
          reasonInvalid: 'Unrecognized QR code',
          reasonExpired: 'Outside validation period',
          reasonCancelled: 'Ticket was cancelled',
          reasonWrongTrip: 'Ticket belongs to another trip',
          reasonUnauthorized: 'Operator not assigned to trip',
          p1Name: 'Layla Al-Rashid',
          p2Name: 'Tariq Al-Harbi',
          p3Name: 'Maha Al-Otaibi',
          p4Name: 'Ziad Al-Ghamdi',
          p5Name: 'Huda Al-Shehri',
          p6Name: 'Faisal Al-Qahtani',
          unrecognizedPassenger: '[Unrecognized QR]',
          tripARoute: '[Trip Ref A] · [Route Name A]',
          tripBRoute: '[Trip Ref B] · [Route Name B]',
          tripCRoute: '[Trip Ref C] · [Route Name C]',
          dt1: '[Date · Time 1]',
          dt2: '[Date · Time 2]',
          dt3: '[Date · Time 3]',
          dt4: '[Date · Time 4]',
          dt5: '[Date · Time 5]',
          dt6: '[Date · Time 6]',
          dt7: '[Date · Time 7]',
          loadingTitle: 'Loading validation records...',
          loadingDesc: 'Retrieving QR ticket verification logs for your assigned trips.',
          errorTitle: 'Unable to Load Validation History',
          errorDesc: 'Validation history records could not be retrieved right now. Please try again.',
          retryBtn: 'Retry',
          emptyTitle: 'No validation records found.',
          emptyDesc: 'No QR validation attempts match your selected trip, date, or status filters.',
          resetFiltersBtn: 'Reset Filters',
          footerCopy: '© 2026 MASAR. Operator Portal — University Bus Operations.',
          footerPrivacy: 'Privacy Policy',
          footerSupport: 'Support'
        },
        ar: {
          brandName: 'مسار',
          operatorPortalLabel: 'بوابة المشغل',
          topBarTitle: 'سجل التحقق',
          navDashboard: 'لوحة التحكم',
          navAssignedTrips: 'الرحلات المسندة إليّ',
          navPassengerLists: 'قوائم الركاب',
          navQrScanner: 'ماسح رمز QR',
          navValidationHistory: 'سجل التحقق',
          signOut: 'تسجيل الخروج',
          previewRoleLabel: 'معاينة الدور:',
          roleOwner: 'مالك الحافلة',
          roleEmployee: 'السائق',
          operatorNamePlaceholder: '[اسم المشغل]',
          pageTitle: 'سجل التحقق',
          readOnlyBadge: 'الرحلات المسندة · للقراءة فقط',
          pageSubtitle: 'مراجعة سجلات مسح تذاكر QR ونتائج التحقق للرحلات المسندة إليك.',
          accessDeniedTitle: 'تم رفض الوصول',
          accessDeniedDesc: 'سجل التحقق مقتصر على مالكي الحافلات المصرح لهم. يمكن للسائقين مسح التذاكر لرحلاتهم المسندة باستخدام ماسح رمز QR.',
          goToScannerBtn: 'فتح ماسح رمز QR',
          statTotalScans: 'إجمالي عمليات المسح',
          statTotalScansDesc: 'جميع محاولات المسح',
          statSuccess: 'عمليات التحقق الناجحة',
          statSuccessDesc: 'مقبولة من أول مسح',
          statAlreadyUsed: 'تذاكر مستخدمة مسبقاً',
          statAlreadyUsedDesc: 'محاولات مسح مكررة',
          statFailed: 'عمليات تحقق فاشلة',
          statFailedDesc: 'نتائج الرفض الأخرى',
          filterTripLabel: 'الرحلة المسندة',
          optAllTrips: 'جميع الرحلات المسندة',
          optTripA: '[مرجع الرحلة أ] · [اسم المسار أ]',
          optTripB: '[مرجع الرحلة ب] · [اسم المسار ب]',
          optTripC: '[مرجع الرحلة ج] · [اسم المسار ج]',
          filterDateLabel: 'تاريخ التحقق',
          filterStatusLabel: 'حالة التحقق',
          optAllStatuses: 'جميع الحالات',
          filterSearchLabel: 'البحث بالراكب أو التذكرة',
          searchPlaceholder: 'الاسم أو مرجع التذكرة...',
          viewRecords: 'السجلات',
          viewLoading: 'حالة التحميل',
          viewError: 'حالة الخطأ',
          viewEmpty: 'حالة فارغة',
          recordsShownLabel: 'سجلات معروضة',
          colPassengerName: 'اسم الراكب',
          colTicketRef: 'مرجع التذكرة',
          colSeatNumber: 'رقم المقعد',
          colTripRoute: 'الرحلة / المسار',
          colDateTime: 'تاريخ ووقت التحقق',
          colStatus: 'حالة التحقق',
          colRejectionReason: 'سبب الرفض',
          statusValid: 'صالحة',
          statusAlreadyUsed: 'مستخدمة مسبقاً',
          statusInvalid: 'غير صالحة',
          statusExpired: 'منتهية الصلاحية',
          statusCancelled: 'ملغاة',
          statusWrongTrip: 'رحلة خاطئة',
          statusUnauthorized: 'مشغل غير مصرح له',
          reasonNone: '—',
          reasonAlreadyUsed: 'تم مسح التذكرة مسبقاً',
          reasonInvalid: 'رمز QR غير معروف',
          reasonExpired: 'خارج فترة التحقق المسموح بها',
          reasonCancelled: 'تم إلغاء التذكرة',
          reasonWrongTrip: 'التذكرة تابعة لرحلة أخرى',
          reasonUnauthorized: 'المشغل غير مسند لهذه الرحلة',
          p1Name: 'ليلى الراشد',
          p2Name: 'طارق الحربي',
          p3Name: 'مها العتيبي',
          p4Name: 'زياد الغامدي',
          p5Name: 'هدى الشهري',
          p6Name: 'فيصل القحطاني',
          unrecognizedPassenger: '[رمز QR غير معروف]',
          tripARoute: '[مرجع الرحلة أ] · [اسم المسار أ]',
          tripBRoute: '[مرجع الرحلة ب] · [اسم المسار ب]',
          tripCRoute: '[مرجع الرحلة ج] · [اسم المسار ج]',
          dt1: '[التاريخ · الوقت 1]',
          dt2: '[التاريخ · الوقت 2]',
          dt3: '[التاريخ · الوقت 3]',
          dt4: '[التاريخ · الوقت 4]',
          dt5: '[التاريخ · الوقت 5]',
          dt6: '[التاريخ · الوقت 6]',
          dt7: '[التاريخ · الوقت 7]',
          loadingTitle: 'جاري تحميل سجلات التحقق...',
          loadingDesc: 'يتم جلب سجلات التحقق من تذاكر QR للرحلات المسندة إليك.',
          errorTitle: 'تعذر تحميل سجل التحقق',
          errorDesc: 'تعذر استرجاع سجلات التحقق حالياً. يرجى المحاولة مرة أخرى.',
          retryBtn: 'إعادة المحاولة',
          emptyTitle: 'لم يتم العثور على سجلات تحقق.',
          emptyDesc: 'لا توجد عمليات تحقق تطابق الرحلة أو التاريخ أو الحالة المحددة.',
          resetFiltersBtn: 'إعادة تعيين المرشحات',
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
        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
          const key = el.getAttribute('data-i18n-placeholder');
          if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
        });
      }

      if (langToggleBtn) {
        listen(langToggleBtn, 'click', () => {
          setLanguage(currentLang === 'en' ? 'ar' : 'en');
        });
      }
    
  setLanguage(getLanguage());

  setRole(getRole());

}
