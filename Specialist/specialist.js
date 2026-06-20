/* ═══════════════════════════════════════════
   AutiCare — Specialists Directory
   specialists.js
═══════════════════════════════════════════ */

const SPECIALISTS = [
     {
    id: 'layla-rashid',
    initials: 'LR',
    name: 'Dr. Layla Rashid',
    role: 'Behavioral Analyst (BCBA)',
    experience: '10 yrs experience',
    tags: ['Behavior Plans', 'Parent Training'],
    city: 'Alexandria', area: 'Mandara',
    rating: '4.7', reviews: 41,
    about: 'Board-certified behavior analyst specializing in creating personalized behavior intervention plans and training parents to implement strategies at home.',
    available: 'Sun–Thu, 9am–5pm'
  },
  {
    id: 'amira-hassan',
    initials: 'AH',
    name: 'Dr. Amira Hassan',
    role: 'Child Psychologist',
    experience: '12 yrs experience',
    tags: ['Early Intervention', 'ABA Therapy'],
    city: 'Cairo', area: 'Nasr City',
    rating: '4.9', reviews: 48,
    about: 'Specializes in early intervention for children aged 2–8. Uses ABA therapy combined with play-based approaches to build communication and social skills.',
    available: 'Sat–Thu, 9am–5pm'
  },
   {
    id: 'yasser-fouad',
    initials: 'YF',
    name: 'Dr. Yasser Fouad',
    role: 'Developmental Pediatrician',
    experience: '15 yrs experience',
    tags: ['Diagnosis', 'ADHD + ASD'],
    city: 'Cairo', area: 'Heliopolis',
    rating: '5.0', reviews: 72,
    about: 'One of Egypt\'s leading developmental pediatricians. Specializes in comprehensive ASD and ADHD diagnosis, and developing personalized intervention plans.',
    available: 'Sat–Wed, 11am–7pm'
  }, {
    id: 'nour-eldin',
    initials: 'ND',
    name: 'Dr. Nour El-Din',
    role: 'Occupational Therapist',
    experience: '7 yrs experience',
    tags: ['Sensory Integration', 'Fine Motor'],
    city: 'Tanta', area: 'El Gharbia',
    rating: '4.9', reviews: 29,
    about: 'Focuses on sensory integration therapy and fine motor skill development. Helps children manage sensory sensitivities and build independence in daily tasks.',
    available: 'Mon–Fri, 9am–4pm'
  }, {
    id: 'huda-rashid',
    initials: 'LR',
    name: 'Dr. Huda Rashid',
    role: 'Behavioral Analyst (BCBA)',
    experience: '10 yrs experience',
    tags: ['Behavior Plans', 'Parent Training'],
    city: 'Alexandria', area: 'Mandara',
    rating: '4.3', reviews: 41,
    about: 'Board-certified behavior analyst specializing in creating personalized behavior intervention plans and training parents to implement strategies at home.',
    available: 'Sun–Thu, 9am–5pm'
  },
  {
    id: 'khaled-mansour',
    initials: 'KM',
    name: 'Dr. Khaled Mansour',
    role: 'Speech-Language Therapist',
    experience: '10 yrs experience',
    tags: ['Communication', 'AAC Devices'],
    city: 'Alexandria', area: 'Smouha',
    rating: '4.6', reviews: 36,
    about: 'Expert in AAC (Augmentative & Alternative Communication) for non-verbal and semi-verbal children. Uses PECS, tablets, and naturalistic language intervention.',
    available: 'Sun–Thu, 10am–6pm'
  },
   {
    id: 'ahmed-elkady',
    initials: 'AH',
    name: 'Dr. Ahmed Elkady',
    role: 'Child Psychologist',
    experience: '12 yrs experience',
    tags: ['Early Intervention', 'ABA Therapy'],
    city: 'Giza', area: '6 October City',
    rating: '4.7', reviews: 48,
    about: 'Specializes in early intervention for children aged 2–8. Uses ABA therapy combined with play-based approaches to build communication and social skills.',
    available: 'Sat–Thu, 9am–5pm'
  },
   {
    id: 'mohamed-aboelnaga',
    initials: 'AH',
    name: 'Dr. Mohamed AboElnaga',
    role: 'Developmental Pediatrician',
    experience: '13 yrs experience',
    tags: ['Early Intervention', 'ABA Therapy'],
    city: 'Cairo', area: 'Mokattam City',
    rating: '4.9', reviews: 48,
    about: 'Specializes in early intervention for children aged 2–8. Uses ABA therapy combined with play-based approaches to build communication and social skills.',
    available: 'Sat–Thu, 9am–5pm'
  },
  {
    id: 'Sahar-elsherif',
    initials: 'ND',
    name: 'Dr. Sahar Elsherif',
    role: 'Occupational Therapist',
    experience: '7 yrs experience',
    tags: ['Sensory Integration', 'Fine Motor'],
    city: 'Tanta', area: 'El Gharbia',
    rating: '4.5', reviews: 39,
    about: 'Focuses on sensory integration therapy and fine motor skill development. Helps children manage sensory sensitivities and build independence in daily tasks.',
    available: 'Mon–Fri, 9am–4pm'
  },
  {
    id: 'yasser-fouad',
    initials: 'YF',
    name: 'Dr. Yasser Fouad',
    role: 'Developmental Pediatrician',
    experience: '15 yrs experience',
    tags: ['Diagnosis', 'ADHD + ASD'],
    city: 'Cairo', area: 'Heliopolis',
    rating: '4.1', reviews: 72,
    about: 'One of Egypt\'s leading developmental pediatricians. Specializes in comprehensive ASD and ADHD diagnosis, and developing personalized intervention plans.',
    available: 'Sat–Wed, 11am–7pm'
  },
   {
    id: 'Somia-shaker',
    initials: 'AH',
    name: 'Dr. Somia Shaker',
    role: 'Child Psychologist',
    experience: '12 yrs experience',
    tags: ['Early Intervention', 'ABA Therapy'],
    city: 'Cairo', area: 'Nasr City',
    rating: '4.9', reviews: 48,
    about: 'Specializes in early intervention for children aged 2–8. Uses ABA therapy combined with play-based approaches to build communication and social skills.',
    available: 'Sat–Thu, 9am–5pm'
  },
  {
    id: 'khaled-mansour',
    initials: 'KM',
    name: 'Dr. Khaled Mansour',
    role: 'Speech-Language Therapist',
    experience: '9 yrs experience',
    tags: ['Communication', 'AAC Devices'],
    city: 'Alexandria', area: 'Smouha',
    rating: '4.8', reviews: 36,
    about: 'Expert in AAC (Augmentative & Alternative Communication) for non-verbal and semi-verbal children. Uses PECS, tablets, and naturalistic language intervention.',
    available: 'Sun–Thu, 10am–6pm'
  },
   {
    id: 'Youssef-tarek',
    initials: 'YF',
    name: 'Dr. Youssef Tarek',
    role: 'Developmental Pediatrician',
    experience: '15 yrs experience',
    tags: ['Diagnosis', 'ADHD + ASD'],
    city: 'Cairo', area: 'Heliopolis',
    rating: '5.0', reviews: 72,
    about: 'One of Egypt\'s leading developmental pediatricians. Specializes in comprehensive ASD and ADHD diagnosis, and developing personalized intervention plans.',
    available: 'Sat–Wed, 11am–7pm'
  }, {
    id: 'Amir-hussin',
    initials: 'AH',
    name: 'Dr. Amir Hussin',
    role: 'Child Psychologist',
    experience: '12 yrs experience',
    tags: ['Early Intervention', 'ABA Therapy'],
    city: 'Cairo', area: 'Nasr City',
    rating: '4.3', reviews: 48,
    about: 'Specializes in early intervention for children aged 2–8. Uses ABA therapy combined with play-based approaches to build communication and social skills.',
    available: 'Sat–Thu, 9am–5pm'
  },
   {
    id: 'Mazen-elshazly',
    initials: 'AH',
    name: 'Dr. Mazen Elshazly',
    role: 'Child Psychologist',
    experience: '12 yrs experience',
    tags: ['Early Intervention', 'ABA Therapy'],
    city: 'Cairo', area: 'Nasr City',
    rating: '4.1', reviews: 47,
    about: 'Specializes in early intervention for children aged 2–8. Uses ABA therapy combined with play-based approaches to build communication and social skills.',
    available: 'Sat–Thu, 9am–5pm'
  },
   {
    id: 'nouh-samy',
    initials: 'ND',
    name: 'Dr. Nouh Samy',
    role: 'Occupational Therapist',
    experience: '7 yrs experience',
    tags: ['Sensory Integration', 'Fine Motor'],
    city: 'Tanta', area: 'El Gharbia',
    rating: '4.9', reviews: 29,
    about: 'Focuses on sensory integration therapy and fine motor skill development. Helps children manage sensory sensitivities and build independence in daily tasks.',
    available: 'Mon–Fri, 9am–4pm'
  },
{
    id: 'sameh-gamal',
    initials: 'SG',
    name: 'Dr. Sameh Gamal',
    role: 'Child Psychiatrist',
    experience: '18 yrs experience',
    tags: ['Medication', 'Family Therapy'],
    city: 'Tanta', area: 'City Center',
    rating: '4.8', reviews: 63,
    about: 'Senior child psychiatrist with 18 years of experience. Provides medication management, family therapy, and comprehensive psychiatric evaluation for children with ASD.',
    available: 'Mon–Thu, 10am–6pm'
  },
   {
    id: 'amira-hassan',
    initials: 'AH',
    name: 'Dr. Amira Hassan',
    role: 'Child Psychologist',
    experience: '12 yrs experience',
    tags: ['Early Intervention', 'ABA Therapy'],
    city: 'Cairo', area: 'Nasr City',
    rating: '4.9', reviews: 48,
    about: 'Specializes in early intervention for children aged 2–8. Uses ABA therapy combined with play-based approaches to build communication and social skills.',
    available: 'Sat–Thu, 9am–5pm'
  },
  {
    id: 'soha-elrashidy',
    initials: 'LR',
    name: 'Dr. Soha Elrashidy',
    role: 'Behavioral Analyst (BCBA)',
    experience: '10 yrs experience',
    tags: ['Behavior Plans', 'Parent Training'],
    city: 'Alexandria', area: 'Mandara',
    rating: '4.7', reviews: 46,
    about: 'Board-certified behavior analyst specializing in creating personalized behavior intervention plans and training parents to implement strategies at home.',
    available: 'Sun–Thu, 9am–5pm'
  }, {
    id: 'hanan-ehshikh',
    initials: 'AH',
    name: 'Dr. Hanan Elshikh',
    role: 'Child Psychologist',
    experience: '12 yrs experience',
    tags: ['Early Intervention', 'ABA Therapy'],
    city: 'Cairo', area: 'Nasr City',
    rating: '4.3', reviews: 51,
    about: 'Specializes in early intervention for children aged 2–8. Uses ABA therapy combined with play-based approaches to build communication and social skills.',
    available: 'Sat–Thu, 9am–5pm'
  },
   {
    id: 'Ali-Mortady',
    initials: 'AH',
    name: 'Dr. Ali Mortady',
    role: 'Child Psychologist',
    experience: '12 yrs experience',
    tags: ['Early Intervention', 'ABA Therapy'],
    city: 'Giza', area: 'Zayed City',
    rating: '4.9', reviews: 48,
    about: 'Specializes in early intervention for children aged 2–8. Uses ABA therapy combined with play-based approaches to build communication and social skills.',
    available: 'Sat–Thu, 9am–5pm'
  },
  {
    id: 'samar-gamil',
    initials: 'SG',
    name: 'Dr. Samar Gamil',
    role: 'Child Psychiatrist',
    experience: '18 yrs experience',
    tags: ['Medication', 'Family Therapy'],
    city: 'Tanta', area: 'City Center',
    rating: '4.8', reviews: 63,
    about: 'Senior child psychiatrist with 18 years of experience. Provides medication management, family therapy, and comprehensive psychiatric evaluation for children with ASD.',
    available: 'Mon–Thu, 10am–6pm'
  }, {
    id: 'nourhan-elsherif',
    initials: 'ND',
    name: 'Dr. Nourhan El-shreif',
    role: 'Occupational Therapist',
    experience: '8 yrs experience',
    tags: ['Sensory Integration', 'Fine Motor'],
    city: 'Tanta', area: 'El Gharbia',
    rating: '4.9', reviews: 29,
    about: 'Focuses on sensory integration therapy and fine motor skill development. Helps children manage sensory sensitivities and build independence in daily tasks.',
    available: 'Mon–Fri, 9am–4pm'
  },
   {
    id: 'roqia-ghoniem',
    initials: 'LR',
    name: 'Dr. Roqia Ghoniem',
    role: 'Behavioral Analyst (BCBA)',
    experience: '10 yrs experience',
    tags: ['Behavior Plans', 'Parent Training'],
    city: 'Alexandria', area: 'Mandara',
    rating: '4.3', reviews: 39,
    about: 'Board-certified behavior analyst specializing in creating personalized behavior intervention plans and training parents to implement strategies at home.',
    available: 'Sun–Thu, 9am–5pm'
  },
];

let currentCity = 'all';
let currentSearch = '';
let currentDoctor = null;

// ── Render Grid ──
function renderGrid() {
  const grid = document.getElementById('spGrid');
  const countEl = document.getElementById('spCount');

  let filtered = SPECIALISTS.filter(s => {
    const cityMatch = currentCity === 'all' || s.city === currentCity;
    const searchMatch = currentSearch === '' ||
      s.name.toLowerCase().includes(currentSearch) ||
      s.role.toLowerCase().includes(currentSearch) ||
      s.tags.some(t => t.toLowerCase().includes(currentSearch)) ||
      s.city.toLowerCase().includes(currentSearch);
    return cityMatch && searchMatch;
  });

  countEl.innerHTML = `Showing <span>${filtered.length}</span> specialist${filtered.length !== 1 ? 's' : ''}`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1;">
        <div class="empty-icon">🔍</div>
        <h3>No specialists found</h3>
        <p>Try a different city or search term.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(s => `
    <div class="sp-card">
      <div class="sp-head">
        <div class="sp-avatar">${s.initials}</div>
        <div style="flex:1">
          <div class="sp-name">${s.name}</div>
          <div class="sp-role">${s.role} · ${s.experience}</div>
          <div class="sp-rating">★ ${s.rating} <span style="color:var(--text-muted);font-weight:400">(${s.reviews} reviews)</span></div>
        </div>
      </div>
      <div class="sp-tags">${s.tags.map(t => `<span class="sp-tag">${t}</span>`).join('')}</div>
      <div class="sp-location">📍 <strong>${s.city}</strong> — ${s.area}</div>
      <div style="font-size:0.78rem;color:var(--text-muted)">🕐 ${s.available}</div>
      <div class="sp-divider"></div>
      <div class="sp-actions">
        <button class="btn-book" onclick="openBooking('${s.id}')">Book Appointment</button>
        <button class="btn-profile" onclick="openProfile('${s.id}')">Profile</button>
      </div>
    </div>
  `).join('');
}
// ── Filter by City ──
function filterCity(city) {
  currentCity = city;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-city="${city}"]`).classList.add('active');
  renderGrid();
}
// ── Search ──
function handleSearch(e) {
  currentSearch = e.target.value.toLowerCase().trim();
  renderGrid();
}
// ── Open Booking Modal ──
function openBooking(id) {
  currentDoctor = SPECIALISTS.find(s => s.id === id);
  document.getElementById('modalDoctorName').textContent = 'Book with ' + currentDoctor.name;
  document.getElementById('bookingForm').style.display = 'block';
  document.getElementById('successScreen').style.display = 'none';
  document.getElementById('modalOverlay').classList.add('open');
  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('bDate').min = today;
}
// ── Open Profile ──
function openProfile(id) {
  const s = SPECIALISTS.find(sp => sp.id === id);
  document.getElementById('profileDoctorName').textContent = s.name;
  document.getElementById('profileRole').textContent = s.role + ' · ' + s.experience;
  document.getElementById('profileAbout').textContent = s.about;
  document.getElementById('profileCity').textContent = s.city + ' — ' + s.area;
  document.getElementById('profileAvail').textContent = s.available;
  document.getElementById('profileTags').innerHTML = s.tags.map(t => `<span class="sp-tag">${t}</span>`).join('');
  document.getElementById('profileRating').textContent = '★ ' + s.rating + ' (' + s.reviews + ' reviews)';
  document.getElementById('profileOverlay').classList.add('open');
}
// ── Confirm Booking ──
function confirmBooking() {
  const name = document.getElementById('bName').value.trim();
  const phone = document.getElementById('bPhone').value.trim();
  const date = document.getElementById('bDate').value;

  if (!name || !phone || !date) {
    alert('Please fill in your name, phone number, and preferred date.');
    return;
  }
  // Save to localStorage
  const bookings = JSON.parse(localStorage.getItem('auticare_bookings') || '[]');
  bookings.push({
    doctor: currentDoctor.name,
    name, phone, date,
    notes: document.getElementById('bNotes').value,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('auticare_bookings', JSON.stringify(bookings));
  // Show success
  document.getElementById('bookingForm').style.display = 'none';
  const success = document.getElementById('successScreen');
  success.style.display = 'block';
  document.getElementById('successName').textContent = currentDoctor.name;

  setTimeout(closeModal, 3500);
}
// ── Close Modals ──
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.getElementById('bName').value = '';
  document.getElementById('bPhone').value = '';
  document.getElementById('bDate').value = '';
  document.getElementById('bNotes').value = '';
}
function closeProfile() {
  document.getElementById('profileOverlay').classList.remove('open');
}
// ── Close on overlay click ──
document.getElementById('modalOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
document.getElementById('profileOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeProfile();
});

// ── Init ──
renderGrid();