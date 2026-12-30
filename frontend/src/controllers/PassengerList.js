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

      // Filter, search & empty state logic
      const filterBtns = document.querySelectorAll('.passenger-filter-btn');
      const searchInput = document.getElementById('passengerSearchInput');
      const tableRows = document.querySelectorAll('.passenger-row');
      const mobileCards = document.querySelectorAll('.passenger-mobile-card');
      const tableSection = document.getElementById('passengerTableSection');
      const emptySection = document.getElementById('emptyStateSection');
      const visibleCountDisplay = document.getElementById('visibleCountDisplay');
      const toggleEmptyPreviewBtn = document.getElementById('toggleEmptyPreviewBtn');
      const resetPassengersBtn = document.getElementById('resetPassengersBtn');

      let activeFilter = 'all';
      let forceEmpty = false;

      function applyFilters() {
        const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
        let visibleCount = 0;

        if (forceEmpty) {
          tableSection.setAttribute('hidden', '');
          emptySection.removeAttribute('hidden');
          if (visibleCountDisplay) visibleCountDisplay.textContent = '0';
          return;
        }

        tableRows.forEach((row) => {
          const status = row.getAttribute('data-verification');
          const searchText = (row.getAttribute('data-search') || '') + ' ' + row.textContent.toLowerCase();
          const matchesFilter = activeFilter === 'all' || status === activeFilter;
          const matchesSearch = !query || searchText.includes(query);
          if (matchesFilter && matchesSearch) {
            row.removeAttribute('hidden');
            visibleCount++;
          } else {
            row.setAttribute('hidden', '');
          }
        });

        mobileCards.forEach((card) => {
          const status = card.getAttribute('data-verification');
          const searchText = (card.getAttribute('data-search') || '') + ' ' + card.textContent.toLowerCase();
          const matchesFilter = activeFilter === 'all' || status === activeFilter;
          const matchesSearch = !query || searchText.includes(query);
          if (matchesFilter && matchesSearch) {
            card.removeAttribute('hidden');
          } else {
            card.setAttribute('hidden', '');
          }
        });

        if (visibleCountDisplay) visibleCountDisplay.textContent = String(visibleCount);

        if (visibleCount === 0) {
          tableSection.setAttribute('hidden', '');
          emptySection.removeAttribute('hidden');
        } else {
          tableSection.removeAttribute('hidden');
          emptySection.setAttribute('hidden', '');
        }
      }

      filterBtns.forEach((btn) => {
        listen(btn, 'click', () => {
          forceEmpty = false;
          if (toggleEmptyPreviewBtn) toggleEmptyPreviewBtn.setAttribute('aria-pressed', 'false');
          activeFilter = btn.getAttribute('data-filter') || 'all';
          filterBtns.forEach((b) => {
            const isSelected = b === btn;
            b.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
            b.className = isSelected
              ? 'passenger-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg bg-light-purple text-light-on-purple transition-colors whitespace-nowrap'
              : 'passenger-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap';
          });
          applyFilters();
        });
      });

      if (searchInput) {
        listen(searchInput, 'input', () => {
          forceEmpty = false;
          if (toggleEmptyPreviewBtn) toggleEmptyPreviewBtn.setAttribute('aria-pressed', 'false');
          applyFilters();
        });
      }

      if (toggleEmptyPreviewBtn) {
        listen(toggleEmptyPreviewBtn, 'click', () => {
          forceEmpty = !forceEmpty;
          toggleEmptyPreviewBtn.setAttribute('aria-pressed', forceEmpty ? 'true' : 'false');
          applyFilters();
        });
      }

      if (resetPassengersBtn) {
        listen(resetPassengersBtn, 'click', () => {
          forceEmpty = false;
          if (toggleEmptyPreviewBtn) toggleEmptyPreviewBtn.setAttribute('aria-pressed', 'false');
          activeFilter = 'all';
          if (searchInput) searchInput.value = '';
          filterBtns.forEach((b) => {
            const isAll = b.getAttribute('data-filter') === 'all';
            b.setAttribute('aria-pressed', isAll ? 'true' : 'false');
            b.className = isAll
              ? 'passenger-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg bg-light-purple text-light-on-purple transition-colors whitespace-nowrap'
              : 'passenger-filter-btn px-gutter-md py-1.5 rounded-full text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap';
          });
          applyFilters();
        });
      }

      // Bilingual EN <-> AR translation dictionary
      const i18n = {
        en: {
          brandName: 'MASAR',
          operatorPortalLabel: 'Operator Portal',
          topBarTitle: 'Passenger List',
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
          pageTitle: 'Passenger List',
          passengersBadgeLabel: 'Passengers',
          pageSubtitle: 'View the passengers registered for this trip and check their ticket verification status.',
          scanQrTicket: 'Scan QR Ticket',
          accessDeniedTitle: 'Access Denied',
          accessDeniedDesc: 'The Passenger List is restricted to authorized Bus Owners. Employees can scan tickets for their assigned trips using the QR Scanner.',
          goToScannerBtn: 'Open QR Scanner',
          selectedTripHeading: 'Selected Trip Summary',
          sampleDataNotice: 'Sample Trip Data',
          tripRefLabel: 'Trip Reference',
          tripRefValue: '[Trip Ref A]',
          universityLabel: 'University',
          universityValue: '[University Campus Placeholder]',
          routeLabel: 'Route / Destination',
          routeValue: '[Route Name A]',
          travelDateLabel: 'Travel Date',
          travelDateValue: '[Travel Date]',
          departureLabel: 'Departure Time',
          departureValue: '[Time]',
          assignedBusLabel: 'Assigned Bus',
          totalPassengersLabel: 'Total Passengers',
          assignedBusValue: '[Bus ID A]',
          filterAll: 'All',
          filterNotScanned: 'Not Scanned',
          filterVerified: 'Successfully Verified',
          filterRejected: 'Rejected',
          previewEmptyBtn: 'Preview Empty State',
          searchPlaceholder: 'Search passenger name or ticket ref...',
          showingLabel: 'Shown',
          colPassengerName: 'Passenger Name',
          colTicketRef: 'Ticket Reference',
          colSeatNumber: 'Seat Number',
          colTicketStatus: 'Ticket Status',
          colVerificationStatus: 'Verification Status',
          p1Name: 'Layla Al-Rashid',
          p2Name: 'Tariq Al-Harbi',
          p3Name: 'Maha Al-Otaibi',
          p4Name: 'Ziad Al-Ghamdi',
          p5Name: 'Huda Al-Shehri',
          p6Name: 'Faisal Al-Qahtani',
          p7Name: 'Nasser Al-Dosari',
          ticketValid: 'Valid',
          ticketUsed: 'Used',
          ticketCancelled: 'Cancelled',
          statusNotScanned: 'Not Scanned',
          statusVerified: 'Successfully Verified',
          statusRejected: 'Rejected',
          emptyTitle: 'No Passengers Yet',
          emptyDescription: 'There are currently no passengers registered for this trip.',
          resetFiltersBtn: 'Show Registered Passengers',
          footerCopy: '© 2026 MASAR. Operator Portal — University Bus Operations.',
          footerPrivacy: 'Privacy Policy',
          footerSupport: 'Support'
        },
        ar: {
          brandName: 'مسار',
          operatorPortalLabel: 'بوابة المشغل',
          topBarTitle: 'قائمة الركاب',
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
          pageTitle: 'قائمة الركاب',
          passengersBadgeLabel: 'ركاب',
          pageSubtitle: 'عرض الركاب المسجلين في هذه الرحلة والتحقق من حالة تذاكرهم.',
          scanQrTicket: 'مسح تذكرة QR',
          accessDeniedTitle: 'تم رفض الوصول',
          accessDeniedDesc: 'قائمة الركاب مقصورة على مالكي الحافلات المعتمدين. يمكن للسائقين مسح التذاكر لرحلاتهم المخصصة باستخدام ماسح QR.',
          goToScannerBtn: 'فتح ماسح QR',
          selectedTripHeading: 'ملخص الرحلة المحددة',
          sampleDataNotice: 'بيانات رحلة تجريبية',
          tripRefLabel: 'مرجع الرحلة',
          tripRefValue: '[مرجع الرحلة أ]',
          universityLabel: 'الجامعة',
          universityValue: '[اسم الحرم الجامعي]',
          routeLabel: 'المسار / الوجهة',
          routeValue: '[اسم المسار أ]',
          travelDateLabel: 'تاريخ السفر',
          travelDateValue: '[تاريخ السفر]',
          departureLabel: 'وقت المغادرة',
          departureValue: '[الوقت]',
          assignedBusLabel: 'الحافلة المخصصة',
          totalPassengersLabel: 'إجمالي الركاب',
          assignedBusValue: '[رقم الحافلة أ]',
          filterAll: 'الكل',
          filterNotScanned: 'لم يتم المسح',
          filterVerified: 'تم التحقق بنجاح',
          filterRejected: 'مرفوضة',
          previewEmptyBtn: 'معاينة الحالة الفارغة',
          searchPlaceholder: 'ابحث باسم الراكب أو مرجع التذكرة...',
          showingLabel: 'معروض',
          colPassengerName: 'اسم الراكب',
          colTicketRef: 'مرجع التذكرة',
          colSeatNumber: 'رقم المقعد',
          colTicketStatus: 'حالة التذكرة',
          colVerificationStatus: 'حالة التحقق',
          p1Name: 'ليلى الراشد',
          p2Name: 'طارق الحربي',
          p3Name: 'مها العتيبي',
          p4Name: 'زياد الغامدي',
          p5Name: 'هدى الشهري',
          p6Name: 'فيصل القحطاني',
          p7Name: 'ناصر الدوسري',
          ticketValid: 'صالحة',
          ticketUsed: 'مستخدمة',
          ticketCancelled: 'ملغاة',
          statusNotScanned: 'لم يتم المسح',
          statusVerified: 'تم التحقق بنجاح',
          statusRejected: 'مرفوضة',
          emptyTitle: 'لا يوجد ركاب بعد',
          emptyDescription: 'لا يوجد حالياً ركاب مسجلون في هذه الرحلة.',
          resetFiltersBtn: 'إظهار الركاب المسجلين',
          footerCopy: '© 2026 مسار. بوابة المشغل — عمليات الحافلات الجامعية.',
          footerPrivacy: 'سياسة الخصوصية',
          footerSupport: 'الدعم'
        }
      };

      const langToggleBtn = document.getElementById('langToggleBtn');
      const langToggleLabel = document.getElementById('langToggleLabel');
      const roleSwitchBtns = document.querySelectorAll('.role-switch-btn');
      const accessDeniedSection = document.getElementById('accessDeniedSection');
      let currentLang = 'en';
      let currentRole = 'owner';

      function setRole(role) {
        syncRole(role);
        currentRole = role;
        const isOwner = role === 'owner';
        document.querySelectorAll('[data-owner-only="true"]').forEach((el) => {
          if (isOwner) el.removeAttribute('hidden');
          else el.setAttribute('hidden', '');
        });
        if (accessDeniedSection) {
          if (isOwner) accessDeniedSection.setAttribute('hidden', '');
          else accessDeniedSection.removeAttribute('hidden');
        }
        if (isOwner) {
          applyFilters();
        } else if (emptySection) {
          emptySection.setAttribute('hidden', '');
        }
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
