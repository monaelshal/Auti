/* ═══════════════════════════════════════════
AutiCare — Main JS (Polished & Functional)
═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
    console.log("AutiCare: System Ready 🚀");
    updateGlobalProgress();
    initScrollReveal();
    applyRecommendations();
    updateGlobalProgress();
    markCompletedCards();
    initAccordion();
});

function applyRecommendations() {
    // بيقرأ النتيجة من الـ Storage ولو مفيش بيعتبرها Low
    const currentRisk = localStorage.getItem('riskLevel') || "Low Risk";
    function addBadge(ids) {
        ids.forEach(id => {
            const card = document.getElementById(id);
            if (card) {
                // منع التكرار
                if (!card.querySelector('.rec-badge')) {
                    const badge = document.createElement('div');
                    badge.className = 'rec-badge';
                    badge.innerText = 'REC'; 
                    card.appendChild(badge);
                    card.classList.add('card-highlight');
                }
            }
        });
    }

    if (currentRisk.includes("High")) {
        addBadge(['card-spin', 'card-bubbles', 'card-sensory']);
    } 
    else if (currentRisk.includes("Medium")) {
        addBadge(['card-bubbles', 'card-paint', 'card-music']);
    } 
    else {
        addBadge(['card-shape', 'card-story', 'card-obstacle']);
    }
}
function markCompletedCards() {
    const activityMap = {
        'activity_spin_count': 'card-spin',
        'activity_paint_count': 'card-paint',
        'activity_shape_count': 'card-shape',
        'activity_bubbles_count': 'card-bubbles',
        'activity_music_count': 'card-music',
        'activity_story_count': 'card-story',
        'activity_obstacle_count': 'card-obstacle',
        'activity_sensory_count': 'card-sensory'
    };
    for (let key in activityMap) {

        const countVal = parseInt(localStorage.getItem(key)) || 0;
        const cardId = activityMap[key];
        const cardElement = document.getElementById(cardId);
        if (cardElement) {
            const tag = cardElement.querySelector('.activity-tag');
            if (countVal > 0) {
                cardElement.classList.add('completed-card');
                if (tag) tag.innerText = "Completed ✅";
            } else {
                cardElement.classList.remove('completed-card');
            }
        }
    }
}
// ── 3. تحديث البروجرس بار ──
function updateGlobalProgress() {
    const activityKeys = ['activity_spin_count', 'activity_paint_count', 'activity_shape_count', 'activity_bubbles_count', 'activity_music_count', 'activity_story_count', 'activity_obstacle_count', 'activity_sensory_count'];
    let doneCount = 0;
    activityKeys.forEach(key => {
        if ((parseInt(localStorage.getItem(key)) || 0) > 0) doneCount++;
    });

    const percentage = doneCount * 12.5; 
    const fillBar = document.getElementById('progress-fill');
    const percentText = document.getElementById('progress-percent');
    if (fillBar) fillBar.style.width = percentage + '%';
    if (percentText) percentText.innerText = percentage + '% Completed';
}
// ── 4. Scroll Reveal ──
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((e, i) => {
            if (e.isIntersecting) {
                setTimeout(() => e.target.classList.add('visible'), i * 80);
            }
        });
    }, { threshold: 0.1 });
    reveals.forEach(r => observer.observe(r));
}
// ── 5. Accordion ──
function initAccordion() {
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            header.parentElement.classList.toggle('active');
        });
    });
}
function updateGlobalProgress() {
    const activityKeys = [
        'activity_spin_count', 'activity_paint_count', 'activity_shape_count', 
        'activity_bubbles_count', 'activity_music_count', 'activity_story_count', 
        'activity_obstacle_count', 'activity_sensory_count'
    ];
    let completedCount = 0;
    activityKeys.forEach(key => {
        const val = parseInt(localStorage.getItem(key)) || 0;
        if (val > 0) {
            completedCount++;
        }
    });
    const progressValue = completedCount * 12.5; 

    const countSpan = document.getElementById('activities-done');
    if (countSpan) {
        countSpan.innerText = completedCount; 
    }
    const fillBar = document.getElementById('progress-fill');
    if (fillBar) {
        fillBar.style.width = progressValue + '%';
    }
    const percentLabel = document.getElementById('progress-percent');
    if (percentLabel) {
        percentLabel.innerText = progressValue + '% Completed';
    }
}