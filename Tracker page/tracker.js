window.onload = function() {
    // 1. جلب البيانات الأساسية
    const childName = localStorage.getItem('childName') || "Child";
    const savedScore = parseInt(localStorage.getItem('userInitialScore')) || 0;
    const riskLevel = localStorage.getItem('riskLevel') || "Not Evaluated";
    const startDateStr = localStorage.getItem('startDate') || new Date().toISOString();
    // 2. تحديث النصوص الأساسية (Safe Update)
    try {
        if(document.getElementById('childNameDisplay')) document.getElementById('childNameDisplay').textContent = childName;
        if(document.getElementById('welcomeText')) document.getElementById('welcomeText').textContent = childName + "'s Journey";
        const riskDisplay = document.getElementById('riskLevelDisplay');
        if(riskDisplay) {
            riskDisplay.textContent = riskLevel;
            riskDisplay.style.color = riskLevel.includes("High") ? "#e11d48" : (riskLevel.includes("Medium") ? "#f59e0b" : "#10b981");
        }

        // --- تعديل حسبة الأيام (تبدأ من 29 بدل 30) ---
        const nextEvalDisplay = document.getElementById('nextEvalValue');
        if(nextEvalDisplay) {
            const startDate = new Date(startDateStr);
            const today = new Date();
            const diffTime = Math.abs(today - startDate);
            const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
            // نطرح 1 عشان اليوم الأول يظهر 29
            let daysLeft = 30 - (diffDays % 30) - 1;
            if (daysLeft < 0) daysLeft = 0; 

            nextEvalDisplay.textContent = `In ${daysLeft} Days`;
        }

        // تحديث عدد الأنشطة
        const actCountDisplay = document.getElementById('activitiesCount');
        if(actCountDisplay) actCountDisplay.textContent = riskLevel.includes("High") ? "3/8" : "2/8";

        // --- تحديث النصائح العشوائية من المصفوفة ---
        const tips = [
            "Remember: Progress is not a straight line. Celebrate the small wins today!",
            "Patience is your superpower. Your dedication is making a world of difference.",
            "Try incorporating sensory play into daily routines like bath time.",
            "Visual schedules can help reduce anxiety for your child.",
            "You are doing an amazing job. Don't forget to take five minutes for yourself."
        ];
        const tipDisplay = document.getElementById('dailyTipText');
        if(tipDisplay) {
            const randomTip = tips[Math.floor(Math.random() * tips.length)];
            tipDisplay.textContent = randomTip;
        }

    } catch(e) { console.error("Text Update Error:", e); }

    // 3. رسم الجراف (بشكل مستقل)
    try {
        const canvas = document.getElementById('progressChart');
        if (canvas && typeof Chart !== 'undefined') {
            const ctx = canvas.getContext('2d');
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Current Status', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
                    datasets: [{
                        label: 'Development Score',
                        data: [savedScore, savedScore + 5, savedScore + 12, savedScore + 18, savedScore + 25],
                        borderColor: '#4A90E2',
                        backgroundColor: 'rgba(74, 144, 226, 0.1)',
                        fill: true,
                        tension: 0.4,
                        pointRadius: 5
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    // --- إخفاء المربع (Legend) عشان الجراف يبقى أشيك ---
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: { 
                        y: { 
                            beginAtZero: true, 
                            max: 100,
                            ticks: { callback: value => value + '%' }
                        } 
                    }
                }
            });
        }
    } catch(e) { console.error("Chart Error:", e); }
};