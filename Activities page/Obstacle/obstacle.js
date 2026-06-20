/* ═══════════════════════════════════════════
   AutiCare — Obstacle Course
   activity-obstacle.js
═══════════════════════════════════════════ */

const ACTIVITY_KEY = 'activity_obstacle_count';

window.addEventListener('DOMContentLoaded', () => {
  const saved = parseInt(localStorage.getItem(ACTIVITY_KEY)) || 0;
  document.getElementById('doneCount').textContent = saved;
});

function markDone() {
  let count = parseInt(localStorage.getItem(ACTIVITY_KEY)) || 0;
  count++;
  localStorage.setItem(ACTIVITY_KEY, count);

  let total = parseInt(localStorage.getItem('activitiesDone') || '0');
  localStorage.setItem('activitiesDone', total + 1);

  document.getElementById('doneCount').textContent = count;

  const btn = document.getElementById('doneBtn');
  btn.textContent = '🏃 Course complete! Amazing!';
  btn.classList.add('completed');
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = '✓ Mark as Done Today';
    btn.classList.remove('completed');
    btn.disabled = false;
  }, 2500);
}