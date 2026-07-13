/**
 * Shiva Ji Hospital — 7-Step Online Appointment Wizard Controller
 * Handles step progression, frontend validation, dynamic doctor selection, and booking confirmation ticket
 */

class AppointmentWizard {
  constructor() {
    this.currentStep = 1;
    this.totalSteps = 7;
    this.bookingData = {
      department: '',
      doctor: '',
      doctorFee: '₹1,200',
      date: '',
      slot: '',
      patientName: '',
      age: '',
      gender: 'Male',
      phone: '',
      email: '',
      symptoms: '',
      insurance: 'Self-Pay / Cash',
      tokenNumber: 'SJH-' + Math.floor(100000 + Math.random() * 900000)
    };

    this.doctorsByDepartment = {
      cardiology: [
        { name: 'Dr. Rajeshwar Prasad Shiva', title: 'Director - Interventional Cardiology', fee: '₹1,500', exp: '24+ Yrs' },
        { name: 'Dr. Meenakshi Sundaram', title: 'Senior Consultant - Electrophysiology', fee: '₹1,200', exp: '18+ Yrs' }
      ],
      oncology: [
        { name: 'Dr. Vikramaditya Sinha', title: 'Chairman - Surgical & Robotic Oncology', fee: '₹1,800', exp: '22+ Yrs' },
        { name: 'Dr. Neha Kulkarni', title: 'Lead Radiation Oncologist', fee: '₹1,300', exp: '15+ Yrs' }
      ],
      orthopedics: [
        { name: 'Dr. Arvind Mahajan', title: 'Chief - Robotic Joint Replacement', fee: '₹1,400', exp: '20+ Yrs' },
        { name: 'Dr. Sameer Kapoor', title: 'Sports Medicine & Arthroscopy Specialist', fee: '₹1,100', exp: '14+ Yrs' }
      ],
      neurology: [
        { name: 'Dr. Sreedhar Ranganathan', title: 'Head - Functional Neurosurgery', fee: '₹1,600', exp: '25+ Yrs' }
      ],
      pediatrics: [
        { name: 'Dr. Anaya Banerjee', title: 'Chief Neonatologist & Pediatrician', fee: '₹1,000', exp: '16+ Yrs' }
      ],
      nephrology: [
        { name: 'Dr. Karthik Deshpande', title: 'Director - Renal Transplant Surgery', fee: '₹1,500', exp: '19+ Yrs' }
      ]
    };

    this.init();
  }

  init() {
    this.bindEvents();
    this.showStep(this.currentStep);
  }

  bindEvents() {
    // Next & Prev buttons
    document.querySelectorAll('.btn-wizard-next').forEach(btn => {
      btn.addEventListener('click', () => this.nextStep());
    });
    document.querySelectorAll('.btn-wizard-prev').forEach(btn => {
      btn.addEventListener('click', () => this.prevStep());
    });

    // Step 1: Department card click
    document.querySelectorAll('.dept-select-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.dept-select-card').forEach(c => c.classList.remove('selected', 'border-primary'));
        card.classList.add('selected', 'border-primary');
        this.bookingData.department = card.getAttribute('data-dept');
        this.populateDoctors(this.bookingData.department);
      });
    });

    // Step 4: Slot pill click
    document.addEventListener('click', (e) => {
      if (e.target.closest('.slot-pill')) {
        const pill = e.target.closest('.slot-pill');
        document.querySelectorAll('.slot-pill').forEach(p => p.classList.remove('active', 'btn-primary'));
        document.querySelectorAll('.slot-pill').forEach(p => p.classList.add('btn-outline-primary'));
        pill.classList.add('active', 'btn-primary');
        pill.classList.remove('btn-outline-primary');
        this.bookingData.slot = pill.getAttribute('data-slot');
      }
    });

    // Step 7: Print Ticket
    document.getElementById('btnPrintToken')?.addEventListener('click', () => {
      window.print();
    });
  }

  populateDoctors(deptKey) {
    const container = document.getElementById('wizardDoctorList');
    if (!container) return;
    const docs = this.doctorsByDepartment[deptKey] || this.doctorsByDepartment.cardiology;
    container.innerHTML = '';

    docs.forEach((doc, idx) => {
      const col = document.createElement('div');
      col.className = 'col-md-6 mb-3';
      col.innerHTML = `
        <div class="card p-3 h-100 border rounded-4 doc-select-card cursor-pointer" data-name="${doc.name}" data-fee="${doc.fee}">
          <div class="d-flex align-items-center gap-3">
            <div class="avatar bg-primary bg-opacity-10 text-primary rounded-circle p-3 fs-4">
              <i class="fa-solid fa-user-doctor"></i>
            </div>
            <div>
              <h6 class="fw-bold mb-1">${doc.name}</h6>
              <small class="text-muted d-block">${doc.title}</small>
              <span class="badge bg-success bg-opacity-10 text-success mt-1">Exp: ${doc.exp}</span>
              <span class="badge bg-primary bg-opacity-10 text-primary mt-1 ms-1">Consult Fee: ${doc.fee}</span>
            </div>
          </div>
        </div>
      `;
      col.querySelector('.doc-select-card').addEventListener('click', (e) => {
        document.querySelectorAll('.doc-select-card').forEach(c => c.classList.remove('border-primary', 'bg-light'));
        const cardEl = e.currentTarget;
        cardEl.classList.add('border-primary', 'bg-light');
        this.bookingData.doctor = cardEl.getAttribute('data-name');
        this.bookingData.doctorFee = cardEl.getAttribute('data-fee');
      });
      container.appendChild(col);
    });
  }

  showStep(step) {
    document.querySelectorAll('.wizard-step-pane').forEach(pane => {
      pane.classList.add('d-none');
    });
    const targetPane = document.getElementById(`stepPane${step}`);
    if (targetPane) {
      targetPane.classList.remove('d-none');
    }

    // Update Progress Indicator
    document.querySelectorAll('.wizard-step-indicator').forEach((ind, idx) => {
      const stepNum = idx + 1;
      ind.classList.remove('active', 'completed');
      if (stepNum < step) {
        ind.classList.add('completed');
      } else if (stepNum === step) {
        ind.classList.add('active');
      }
    });

    // Populate summary before step 6
    if (step === 6) {
      this.populateSummary();
    }
    if (step === 7) {
      this.populateSuccessTicket();
    }
  }

  validateStep(step) {
    if (step === 1 && !this.bookingData.department) {
      showToast('Validation Error', 'Please select a Speciality Department to continue.', 'danger');
      return false;
    }
    if (step === 2 && !this.bookingData.doctor) {
      showToast('Validation Error', 'Please choose a Doctor for your consultation.', 'danger');
      return false;
    }
    if (step === 3) {
      const dateEl = document.getElementById('wizardDateInput');
      if (!dateEl || !dateEl.value) {
        showToast('Validation Error', 'Please select a preferred Appointment Date.', 'danger');
        return false;
      }
      this.bookingData.date = dateEl.value;
    }
    if (step === 4 && !this.bookingData.slot) {
      showToast('Validation Error', 'Please select a Time Slot (Morning / Afternoon / Evening).', 'danger');
      return false;
    }
    if (step === 5) {
      const nameEl = document.getElementById('patientName');
      const phoneEl = document.getElementById('patientPhone');
      const ageEl = document.getElementById('patientAge');

      if (!nameEl.value || !phoneEl.value || !ageEl.value) {
        showToast('Validation Error', 'Please fill in required Patient Name, Age, and Contact Phone.', 'danger');
        return false;
      }
      this.bookingData.patientName = nameEl.value;
      this.bookingData.phone = phoneEl.value;
      this.bookingData.age = ageEl.value;
      this.bookingData.email = document.getElementById('patientEmail')?.value || 'N/A';
      this.bookingData.symptoms = document.getElementById('patientSymptoms')?.value || 'General Consultation';
      this.bookingData.insurance = document.getElementById('patientInsurance')?.value || 'Self-Pay / Cash';
    }
    return true;
  }

  nextStep() {
    if (!this.validateStep(this.currentStep)) return;
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
      this.showStep(this.currentStep);
      window.scrollTo({ top: 150, behavior: 'smooth' });
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.showStep(this.currentStep);
      window.scrollTo({ top: 150, behavior: 'smooth' });
    }
  }

  populateSummary() {
    document.getElementById('sumDept').innerText = this.bookingData.department.toUpperCase();
    document.getElementById('sumDoctor').innerText = this.bookingData.doctor;
    document.getElementById('sumFee').innerText = this.bookingData.doctorFee;
    document.getElementById('sumDate').innerText = this.bookingData.date;
    document.getElementById('sumSlot').innerText = this.bookingData.slot;
    document.getElementById('sumPatient').innerText = `${this.bookingData.patientName} (${this.bookingData.age} Yrs / ${this.bookingData.gender})`;
    document.getElementById('sumPhone').innerText = this.bookingData.phone;
    document.getElementById('sumInsurance').innerText = this.bookingData.insurance;
  }

  populateSuccessTicket() {
    document.getElementById('ticketToken').innerText = this.bookingData.tokenNumber;
    document.getElementById('ticketPatient').innerText = this.bookingData.patientName;
    document.getElementById('ticketDoctor').innerText = this.bookingData.doctor;
    document.getElementById('ticketDateTime').innerText = `${this.bookingData.date} — ${this.bookingData.slot}`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('wizardContainer')) {
    window.hospitalWizard = new AppointmentWizard();
  }
});
