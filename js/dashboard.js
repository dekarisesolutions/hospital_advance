/**
 * Shiva Ji Hospital — Patient & Admin Dashboard Controller
 * Handles sidebar collapse, live search/filtering in data tables, and CRUD modal simulations
 */

document.addEventListener('DOMContentLoaded', () => {
  initSidebarToggle();
  initTableSearch();
  initAdminModals();
});

function initSidebarToggle() {
  const toggleBtn = document.getElementById('sidebarToggle');
  const sidebar = document.querySelector('.dashboard-sidebar');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('d-none');
    });
  }
}

function initTableSearch() {
  const searchInput = document.getElementById('tableSearchInput');
  const tableRows = document.querySelectorAll('.table-searchable tbody tr');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      tableRows.forEach(row => {
        const text = row.innerText.toLowerCase();
        if (text.includes(query)) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    });
  }
}

function initAdminModals() {
  // Demo Add Doctor Form Simulation
  const addDocForm = document.getElementById('addDoctorForm');
  if (addDocForm) {
    addDocForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const docName = document.getElementById('newDocName')?.value || 'Dr. New Specialist';
      const docDept = document.getElementById('newDocDept')?.value || 'Cardiology';
      
      showToast('Doctor Added Successfully', `${docName} (${docDept}) has been added to Shiva Ji Hospital OPD schedule.`);
      const modalEl = document.getElementById('addDoctorModal');
      if (modalEl && window.bootstrap) {
        const bsModal = bootstrap.Modal.getInstance(modalEl);
        bsModal?.hide();
      }
      addDocForm.reset();
    });
  }

  // Delete Confirmation demo
  document.querySelectorAll('.btn-delete-demo').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (confirm('Are you sure you want to remove this record from Shiva Ji Hospital database?')) {
        const row = e.target.closest('tr');
        row?.remove();
        showToast('Record Removed', 'The item has been deleted successfully.', 'info');
      }
    });
  });
}
