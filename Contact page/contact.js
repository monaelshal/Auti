/* ═══════════════════════════════════════════
   AutiCare — Contact Page
   contact.js
═══════════════════════════════════════════ */

function sendMessage() {
  const name    = document.getElementById('fName').value.trim();
  const email   = document.getElementById('fEmail').value.trim();
  const topic   = document.getElementById('fTopic').value;
  const message = document.getElementById('fMessage').value.trim();

  // Validation
  if (!name || !email || !topic || !message) {
    alert('Please fill in all required fields.');
    return;
  }
  if (!email.includes('@')) {
    alert('Please enter a valid email address.');
    return;
  }
  // Save to localStorage
  const messages = JSON.parse(localStorage.getItem('auticare_messages') || '[]');
  messages.push({
    name, email,
    phone: document.getElementById('fPhone').value.trim(),
    topic, message,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('auticare_messages', JSON.stringify(messages));
  // Show success
  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('successState').style.display = 'block';
}
function resetForm() {
  document.getElementById('fName').value = '';
  document.getElementById('fEmail').value = '';
  document.getElementById('fPhone').value = '';
  document.getElementById('fTopic').value = '';
  document.getElementById('fMessage').value = '';
  document.getElementById('contactForm').style.display = 'block';
  document.getElementById('successState').style.display = 'none';
}