/**
 * Shiva Ji Hospital — Global Interactive Script (ES6 + Vanilla JS + jQuery)
 * Handles Dark Mode, Sticky Navigation, Toast Notifications, Search Modal, and Filterable Lists
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initStickyHeader();
  initSearchPopup();
  initCookieConsent();
  initBackToTop();
  initGridFilters();
});

/* =========================================
   1. DARK MODE TOGGLE (With LocalStorage)
========================================= */
function initTheme() {
  const toggleBtn = document.getElementById('themeToggleBtn');
  const currentTheme = localStorage.getItem('shivaji_theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('shivaji_theme', newTheme);
      updateThemeIcon(newTheme);
      showToast('Theme Updated', `Switched to ${newTheme.toUpperCase()} mode`, 'info');
    });
  }
}

function updateThemeIcon(theme) {
  const iconEl = document.querySelector('#themeToggleBtn i');
  if (iconEl) {
    if (theme === 'dark') {
      iconEl.className = 'fa-solid fa-sun text-warning';
    } else {
      iconEl.className = 'fa-solid fa-moon text-primary';
    }
  }
}

/* =========================================
   2. STICKY HEADER & SHADOW
========================================= */
function initStickyHeader() {
  const header = document.querySelector('.main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('shadow-sm');
    } else {
      header?.classList.remove('shadow-sm');
    }
  });
}

/* =========================================
   3. SEARCH MODAL POPUP
========================================= */
function initSearchPopup() {
  const searchInput = document.getElementById('globalSearchInput');
  const resultsBox = document.getElementById('globalSearchResults');

  const hospitalIndex = [
    { title: 'Cardiology & Robotic Cardiac Surgery', cat: 'Department', url: 'department-details.html' },
    { title: 'Dr. Rajeshwar Prasad Shiva (Director Cardiology)', cat: 'Doctor', url: 'doctor-profile.html' },
    { title: 'Full Body Executive Master Checkup (₹4,999)', cat: 'Package', url: 'packages.html' },
    { title: 'Book Instant Online Appointment', cat: 'Booking', url: 'appointment.html' },
    { title: 'Patient Login & Medical Records Portal', cat: 'Portal', url: 'login.html' },
    { title: 'Emergency 24x7 Ambulance Helpline', cat: 'Emergency', url: 'contact.html' },
    { title: 'Oncology & Comprehensive Cancer Care', cat: 'Department', url: 'departments.html' }
  ];

  if (searchInput && resultsBox) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      resultsBox.innerHTML = '';
      if (!query) return;

      const filtered = hospitalIndex.filter(item => 
        item.title.toLowerCase().includes(query) || item.cat.toLowerCase().includes(query)
      );

      if (filtered.length === 0) {
        resultsBox.innerHTML = `<div class="p-3 text-muted text-center">No matching departments, doctors, or services found.</div>`;
        return;
      }

      filtered.forEach(item => {
        const div = document.createElement('a');
        div.href = item.url;
        div.className = 'list-group-item list-group-item-action d-flex justify-content-between align-items-center py-3';
        div.innerHTML = `
          <div>
            <div class="fw-bold text-dark">${item.title}</div>
            <small class="text-muted">${item.cat}</small>
          </div>
          <i class="fa-solid fa-chevron-right text-primary"></i>
        `;
        resultsBox.appendChild(div);
      });
    });
  }
}

/* =========================================
   4. TOAST NOTIFICATIONS
========================================= */
function showToast(title, message, type = 'success') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    container.style.zIndex = '1100';
    document.body.appendChild(container);
  }

  const badgeColor = type === 'success' ? 'bg-success' : (type === 'danger' ? 'bg-danger' : 'bg-primary');
  const icon = type === 'success' ? 'fa-circle-check' : (type === 'danger' ? 'fa-triangle-exclamation' : 'fa-circle-info');

  const toastId = 'toast_' + Date.now();
  const toastHtml = `
    <div id="${toastId}" class="toast align-items-center border-0 shadow-lg show" role="alert" aria-live="assertive" aria-atomic="true" style="border-radius: 14px; background: var(--bg-card); color: var(--text-dark); min-width: 300px;">
      <div class="toast-header border-0 pb-0" style="background: transparent;">
        <i class="fa-solid ${icon} text-primary me-2"></i>
        <strong class="me-auto fw-bold">${title}</strong>
        <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
      <div class="toast-body pt-1 text-muted">
        ${message}
      </div>
    </div>
  `;
  container.insertAdjacentHTML('beforeend', toastHtml);

  setTimeout(() => {
    const el = document.getElementById(toastId);
    if (el) el.remove();
  }, 4500);
}

/* =========================================
   5. COOKIE CONSENT POPUP
========================================= */
function initCookieConsent() {
  const consented = localStorage.getItem('shivaji_cookie_consent');
  if (!consented) {
    const popup = document.createElement('div');
    popup.id = 'cookieBanner';
    popup.className = 'position-fixed bottom-0 start-0 m-4 p-4 shadow-lg';
    popup.style.cssText = 'z-index: 1080; max-width: 420px; border-radius: 18px; background: var(--bg-card); border: 1px solid var(--border-light);';
    popup.innerHTML = `
      <div class="d-flex align-items-start gap-3">
        <div class="fs-2 text-primary"><i class="fa-solid fa-cookie-bite"></i></div>
        <div>
          <h6 class="fw-bold mb-1">Patient Privacy & Cookies</h6>
          <p class="small text-muted mb-3">We use cookies to enhance patient experience, maintain secure appointments, and anonymize medical analytics in accordance with HIPAA/NABH guidelines.</p>
          <div class="d-flex gap-2">
            <button class="btn btn-sm btn-medical-primary w-100" id="acceptCookieBtn">Accept & Continue</button>
            <button class="btn btn-sm btn-outline-secondary" id="declineCookieBtn">Decline</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(popup);

    document.getElementById('acceptCookieBtn')?.addEventListener('click', () => {
      localStorage.setItem('shivaji_cookie_consent', 'true');
      popup.remove();
      showToast('Preferences Saved', 'Your privacy preferences have been updated.');
    });
    document.getElementById('declineCookieBtn')?.addEventListener('click', () => {
      popup.remove();
    });
  }
}

/* =========================================
   6. BACK TO TOP
========================================= */
function initBackToTop() {
  let backBtn = document.getElementById('backToTopBtn');
  if (!backBtn) {
    backBtn = document.createElement('button');
    backBtn.id = 'backToTopBtn';
    backBtn.className = 'float-btn float-top';
    backBtn.style.cssText = 'display: none; border: none; cursor: pointer;';
    backBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i><span class="float-label">Back to Top</span>';
    const widgets = document.querySelector('.floating-widgets');
    if (widgets) {
      widgets.insertBefore(backBtn, widgets.firstChild);
    } else {
      backBtn.style.position = 'fixed';
      backBtn.style.bottom = '165px';
      backBtn.style.right = '28px';
      backBtn.style.zIndex = '1090';
      document.body.appendChild(backBtn);
    }
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      backBtn.style.display = 'flex';
    } else {
      backBtn.style.display = 'none';
    }
  });

  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =========================================
   7. GRID FILTERS (Doctors / Departments)
========================================= */
function initGridFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active', 'btn-medical-primary'));
      filterBtns.forEach(b => b.classList.add('btn-outline-medical'));
      btn.classList.add('active', 'btn-medical-primary');
      btn.classList.remove('btn-outline-medical');

      const filterValue = btn.getAttribute('data-filter');
      const cards = document.querySelectorAll('.filterable-item');

      cards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCat === filterValue) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}
