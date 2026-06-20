/* ═══════════════════════════════════════════
   AutiCare — Screening Page JavaScript
   screening.js
═══════════════════════════════════════════ */

let currentStep = 0;
const totalSteps = 4;
const answers = {};

// Risk scoring: "no" to positive skills = risk, "yes" to concerning behaviors = risk
const riskAnswers = {
  q1: 'no',  q2: 'no',  q3: 'no',  q4: 'no',  q5: 'no',
  q6: 'no',  q7: 'yes', q8: 'yes', q9: 'yes', q10: 'yes',
  q11: 'no', q12: 'yes', q13: 'yes', q14: 'no', q15: 'no'
};

const stepLabels = [
  'Step 1 of 4 — Child Info',
  'Step 2 of 4 — Social Communication',
  'Step 3 of 4 — Behavior & Play',
  'Step 4 of 4 — Language & Development'
];
function updateProgress(step) {
  const pct = Math.round((step / totalSteps) * 100);
  document.getElementById('progressBar').style.width = pct + '%';
  document.getElementById('progressPct').textContent = pct + '%';
  document.getElementById('progressText').textContent = stepLabels[step] || 'Complete ✓';
}
function answer(qId, val, btn) {
  answers[qId] = val;
  const card = document.getElementById(qId);
  card.classList.add('answered');
  card.querySelectorAll('.answer-btn').forEach(b => {
    b.classList.remove('selected-yes', 'selected-no');
  });
  btn.classList.add(val === 'yes' ? 'selected-yes' : 'selected-no');
}
function nextStep(step) {
  document.getElementById('step-' + step).classList.remove('active');
  currentStep = step + 1;
  if (currentStep < totalSteps) {
    document.getElementById('step-' + currentStep).classList.add('active');
    updateProgress(currentStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
function prevStep(step) {
  document.getElementById('step-' + step).classList.remove('active');
  currentStep = step - 1;
  document.getElementById('step-' + currentStep).classList.add('active');
  updateProgress(currentStep);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function showResults() {
  document.getElementById('step-3').classList.remove('active');
  document.getElementById('step-results').classList.add('active');
  updateProgress(4);
  // 1. Calculate risk score
  let riskScore = 0;
  for (const [qId, ans] of Object.entries(answers)) {
    if (ans === riskAnswers[qId]) riskScore++;
  }
  const rawName = document.getElementById('childName').value || 'your child';
  const name = rawName.charAt(0).toUpperCase() + rawName.slice(1).toLowerCase();
  
  const total = Object.keys(answers).length;
  let level, icon, title, desc, levelClass, nextStepsHTML;

  // 2. Determine Risk Levels
  if (riskScore <= 2) {
    level = 'Low Risk';
    icon = '🌿';
    levelClass = 'result-low';
    title = `Good news about ${name}`;
    desc = `Based on your responses, ${name} shows low indicators for autism spectrum concerns at this time.`;
    nextStepsHTML = `<strong>✅ Recommended:</strong> Continue regular developmental monitoring.`;
  } else if (riskScore <= 6) {
    level = 'Medium Risk';
    icon = '🔍';
    levelClass = 'result-medium';
    title = `Some areas to explore for ${name}`;
    desc = `Your responses suggest some developmental areas worth discussing with a specialist.`;
    nextStepsHTML = `<strong>📋 Recommended:</strong> Schedule a consultation for a professional evaluation.`;
  } else {
    level = 'High Risk';
    icon = '❤️';
    levelClass = 'result-high';
    title = `${name} may benefit from evaluation`;
    desc = `Your responses indicate several indicators associated with autism spectrum disorder.`;
    nextStepsHTML = `<strong>🚨 Strongly Recommended:</strong> Please contact a specialist as soon as possible.`;
  }
  let progressStart = Math.max(10, 100 - (riskScore * 6)); 
  localStorage.setItem('userInitialScore', progressStart);
  localStorage.setItem('childName', name);
  localStorage.setItem('riskLevel', level);
  // 4. Update UI with the Dynamic Tracker Button
  document.getElementById('resultCard').innerHTML = `
    <div class="result-icon">${icon}</div>
    <h2>${title}</h2>
    <div class="result-score">Risk Indicators: <strong>${riskScore} out of ${total}</strong> questions</div>
    <div class="result-level ${levelClass}">${level}</div>
    <p>${desc}</p>
    <div class="next-steps-box">
      <strong>📌 What to do next:</strong>
      <p style="font-size:0.9rem; color:var(--text-muted);">${nextStepsHTML}</p>
    </div>
    <div class="result-actions" style="display: flex; flex-direction: column; gap: 12px; align-items: center;">
      <a href="../Tracker page/tracker.html" class="btn-primary" style="width: 100%; text-align: center; background: #2F6DA6; padding: 15px; text-decoration: none; border-radius: 10px; color: white; font-weight: bold; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
        📊 Go to your Dashboard to see the chart
      </a>
      <div style="display: flex; gap: 10px; width: 100%;">
        <a href="../index.html#specialists" class="btn-outline" style="flex: 1; text-align: center; padding: 10px; border: 1px solid #4A90E2; text-decoration: none; border-radius: 10px; color: #4A90E2;">Find Specialist</a>
        <a href="../index.html" class="btn-outline" style="flex: 1; text-align: center; padding: 10px; border: 1px solid #ccc; text-decoration: none; border-radius: 10px; color: #666;">Home</a>
      </div>
    </div>

    <div class="important-note">
      ⚠️ <strong>Important:</strong> This is NOT a clinical diagnosis. Please share these results with your doctor.
    </div>
  `;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}
updateProgress(0);
function resetAllDataForNewTest() {
    localStorage.clear(); 
    console.log("Storage Cleared! All counts are 0.");
}
