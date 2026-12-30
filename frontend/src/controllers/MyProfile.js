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
          topBarTitle: "My Profile",
          studentNamePlaceholder: "[Student Name]",
          studentEmailPlaceholder: "[Student Email]",
          universityPlaceholder: "[University Name]",
          toggleLabel: "العربية",
          pageTitle: "My Profile",
          pageSubtitle: "Manage your personal information and keep your account details up to date.",
          studentAccountLabel: "Student Account",
          savedMessage: "Your profile information has been updated.",
          personalInfoHeading: "Personal Information",
          editProfileBtn: "Edit Profile",
          fullNameLabel: "Full Name",
          emailLabel: "Email Address",
          universityLabel: "University",
          cancelBtn: "Cancel",
          saveChangesBtn: "Save Changes",
          accountInfoHeading: "Account Information",
          accountTypeLabel: "Account Type",
          accountTypeValue: "Student",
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
          topBarTitle: "ملفي الشخصي",
          studentNamePlaceholder: "[اسم الطالب]",
          studentEmailPlaceholder: "[البريد الإلكتروني للطالب]",
          universityPlaceholder: "[اسم الجامعة]",
          toggleLabel: "English",
          pageTitle: "ملفي الشخصي",
          pageSubtitle: "أدر معلوماتك الشخصية وحافظ على تحديث بيانات حسابك.",
          studentAccountLabel: "حساب طالب",
          savedMessage: "تم تحديث معلومات ملفك الشخصي بنجاح.",
          personalInfoHeading: "المعلومات الشخصية",
          editProfileBtn: "تعديل الملف الشخصي",
          fullNameLabel: "الاسم الكامل",
          emailLabel: "البريد الإلكتروني",
          universityLabel: "الجامعة",
          cancelBtn: "إلغاء",
          saveChangesBtn: "حفظ التغييرات",
          accountInfoHeading: "معلومات الحساب",
          accountTypeLabel: "نوع الحساب",
          accountTypeValue: "طالب",
          footerCopy: "© 2026 مسار (MASAR). منصة حجز وإدارة تذاكر حافلات الجامعة.",
          privacyLink: "سياسة الخصوصية",
          helpLink: "الدعم"
        }
      };

      let currentLang = "en";
      let isEditing = false;
      let profileEdited = false;
      let savedValues = {
        name: "[Student Name]",
        email: "[Student Email]",
        university: "[University Name]"
      };

      const htmlEl = document.documentElement;
      const langToggleBtn = document.getElementById("langToggleBtn");
      const langToggleLabel = document.getElementById("langToggleLabel");
      const mobileMenuBtn = document.getElementById("mobileMenuBtn");
      const mobileMenuIcon = document.getElementById("mobileMenuIcon");
      const mobileNavDrawer = document.getElementById("mobileNavDrawer");
      const profileMenuBtn = document.getElementById("profileMenuBtn");
      const profileMenuDropdown = document.getElementById("profileMenuDropdown");

      const editProfileBtn = document.getElementById("editProfileBtn");
      const cancelEditBtn = document.getElementById("cancelEditBtn");
      const personalInfoForm = document.getElementById("personalInfoForm");
      const editActionsRow = document.getElementById("editActionsRow");
      const fullNameInput = document.getElementById("fullNameInput");
      const emailInput = document.getElementById("emailInput");
      const universityInput = document.getElementById("universityInput");
      const profileSavedBanner = document.getElementById("profileSavedBanner");

      const overviewName = document.getElementById("overviewName");
      const overviewEmail = document.getElementById("overviewEmail");
      const overviewUniversity = document.getElementById("overviewUniversity");
      const accountUniversityValue = document.getElementById("accountUniversityValue");
      const topBarStudentName = document.getElementById("topBarStudentName");

      function setEditMode(editing) {
        isEditing = editing;
        [fullNameInput, emailInput, universityInput].forEach((input) => {
          input.disabled = !editing;
          if (editing) {
            input.classList.remove("bg-light-surface-variant");
            input.classList.add("bg-light-surface");
          } else {
            input.classList.add("bg-light-surface-variant");
            input.classList.remove("bg-light-surface");
          }
        });
        editActionsRow.hidden = !editing;
        editProfileBtn.hidden = editing;
        if (editing) {
          profileSavedBanner.hidden = true;
          fullNameInput.focus();
        }
      }

      listen(editProfileBtn, "click", () => {
        savedValues = {
          name: fullNameInput.value,
          email: emailInput.value,
          university: universityInput.value
        };
        setEditMode(true);
      });

      listen(cancelEditBtn, "click", () => {
        fullNameInput.value = savedValues.name;
        emailInput.value = savedValues.email;
        universityInput.value = savedValues.university;
        setEditMode(false);
      });

      listen(personalInfoForm, "submit", (e) => {
        e.preventDefault();
        const newName = fullNameInput.value.trim() || savedValues.name;
        const newEmail = emailInput.value.trim() || savedValues.email;
        const newUniv = universityInput.value.trim() || savedValues.university;

        savedValues = { name: newName, email: newEmail, university: newUniv };
        profileEdited = true;
        overviewName.textContent = newName;
        topBarStudentName.textContent = newName;
        overviewEmail.textContent = newEmail;
        accountUniversityValue.textContent = newUniv;

        setEditMode(false);
        profileSavedBanner.hidden = false;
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

        if (!isEditing && !profileEdited) {
          fullNameInput.value = dict.studentNamePlaceholder;
          emailInput.value = dict.studentEmailPlaceholder;
          universityInput.value = dict.universityPlaceholder;
        }
        if (profileEdited) {
          overviewName.textContent = savedValues.name;
          topBarStudentName.textContent = savedValues.name;
          overviewEmail.textContent = savedValues.email;
          accountUniversityValue.textContent = savedValues.university;
        }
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
    
  applyLanguage(getLanguage());

}
