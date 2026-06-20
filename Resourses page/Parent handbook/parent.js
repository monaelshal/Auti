
function openChapter(evt, chapterId) {
    // 1. جلب كل الأقسام (Panels) وإخفائها تماماً
    const panels = document.querySelectorAll('.tab-panel');
    panels.forEach(panel => {
        panel.style.display = 'none'; // إخفاء ميكانيكي
        panel.classList.remove('active'); // إزالة كلاس الأنيميشن
    });

    // 2. إزالة حالة النشاط (Active) من كل زراير السايدبار
    const buttons = document.querySelectorAll('.sb-tab-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    // 3. إظهار السكشن المطلوب فقط
    const targetPanel = document.getElementById(chapterId);
    if (targetPanel) {
        targetPanel.style.display = 'block'; // إظهار ميكانيكي
        // تأخير بسيط جداً (10ms) عشان الـ CSS Animation يلحق يشتغل
        setTimeout(() => {
            targetPanel.classList.add('active');
        }, 10);

        // 4. تفعيل الزرار اللي تم الضغط عليه
        evt.currentTarget.classList.add('active');

        // 5. اختياري: سكرول لأعلى السكشن (عشان لو الأم كانت نازلة لتحت في سكشن قديم)
        document.querySelector('.hb-main-content').scrollTop = 0;
    }
}

// إضافة مستمع للأحداث للتأكد من أن أول سكشن (Diagnosis) يظهر بشكل صحيح عند التحميل
document.addEventListener('DOMContentLoaded', () => {
    // التأكد أن أول سكشن مفتوح تلقائياً
    const firstPanel = document.getElementById('diagnosis');
    if (firstPanel) {
        firstPanel.style.display = 'block';
        firstPanel.classList.add('active');
    }
});
