/**
 * Shiva Ji Hospital — Chart.js Analytics Configurations
 * Renders Patient Growth, Speciality Share, Monthly Revenue, and Doctor Performance charts
 */

document.addEventListener('DOMContentLoaded', () => {
  initPatientGrowthChart();
  initSpecialityChart();
  initRevenueChart();
  initDoctorPerformanceChart();
});

function initPatientGrowthChart() {
  const ctx = document.getElementById('patientGrowthChart');
  if (!ctx || typeof Chart === 'undefined') return;

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [
        {
          label: 'OPD Outpatients (2025-26)',
          data: [3200, 3600, 4100, 3950, 4400, 4900, 5300, 5800, 6100, 6500, 6900, 7400],
          borderColor: '#088395',
          backgroundColor: 'rgba(8, 131, 149, 0.12)',
          fill: true,
          tension: 0.4,
          borderWidth: 3
        },
        {
          label: 'IPD Admitted Patients',
          data: [850, 920, 1100, 1050, 1200, 1350, 1480, 1600, 1720, 1850, 1980, 2150],
          borderColor: '#084e8a',
          backgroundColor: 'transparent',
          borderDash: [5, 5],
          tension: 0.4,
          borderWidth: 2.5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top' }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

function initSpecialityChart() {
  const ctx = document.getElementById('specialityChart');
  if (!ctx || typeof Chart === 'undefined') return;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Cardiology', 'Oncology', 'Robotic Surgery', 'Orthopedics', 'Neurology', 'Pediatrics'],
      datasets: [{
        data: [28, 22, 18, 14, 11, 7],
        backgroundColor: [
          '#084e8a',
          '#088395',
          '#10b981',
          '#e6a422',
          '#6366f1',
          '#ec4899'
        ],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });
}

function initRevenueChart() {
  const ctx = document.getElementById('revenueChart');
  if (!ctx || typeof Chart === 'undefined') return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
      datasets: [{
        label: 'Monthly Hospital Revenue (₹ in Lakhs)',
        data: [42.8, 48.5, 55.2, 51.0, 62.4, 71.8, 78.3, 85.4],
        backgroundColor: '#088395',
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      }
    }
  });
}

function initDoctorPerformanceChart() {
  const ctx = document.getElementById('doctorPerformanceChart');
  if (!ctx || typeof Chart === 'undefined') return;

  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['OPD Consults', 'Surgical Success', 'Patient Rating', 'Emergency Response', 'Research Papers'],
      datasets: [{
        label: 'Cardiology Dept Avg',
        data: [95, 99, 98, 96, 90],
        borderColor: '#084e8a',
        backgroundColor: 'rgba(8, 78, 138, 0.2)',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });
}
