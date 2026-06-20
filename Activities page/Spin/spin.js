/* ═══════════════════════════════════════════
   AutiCare — Spin & Balance Game
   activity-spin.js
═══════════════════════════════════════════ */
const ACTIVITY_KEY = 'activity_spin_count';
// ── Load saved count on page load ──
window.addEventListener('DOMContentLoaded', () => {
  const saved = parseInt(localStorage.getItem(ACTIVITY_KEY)) || 0;
  document.getElementById('doneCount').textContent = saved;
});
// ── Mark as Done ──
function markDone() {
  let count = parseInt(localStorage.getItem(ACTIVITY_KEY)) || 0;
  count++;
  localStorage.setItem(ACTIVITY_KEY, count);
  // Update total activities done for tracker
  let total = parseInt(localStorage.getItem('activitiesDone') || '0');
  localStorage.setItem('activitiesDone', total + 1);
  // Update UI
  document.getElementById('doneCount').textContent = count;
  const btn = document.getElementById('doneBtn');
  btn.textContent = '🎉 Amazing! Well done!';
  btn.classList.add('completed');
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = '✓ Mark as Done Today';
    btn.classList.remove('completed');
    btn.disabled = false;
  }, 2500);
}

////