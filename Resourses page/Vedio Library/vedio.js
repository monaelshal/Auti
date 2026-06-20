
function showSection(sectionId) {
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.classList.add('active');
    }

    const buttons = document.querySelectorAll('.nav-item');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        // لو النص بتاع الـ onclick جوه الزرار فيه الـ ID بتاع السكشن، نخليه active
        if (btn.getAttribute('onclick').includes(sectionId)) {
            btn.classList.add('active');
        }
    });
}
// 3.  قفل الفيديو
function closeVideo() {
    const modal = document.getElementById('vModal');
    const iframe = document.getElementById('vFrame');
    
    modal.style.display = "none";
    iframe.src = ""; 
}

window.onclick = function(event) {
    const modal = document.getElementById('vModal');
    if (event.target == modal) {
        closeVideo();
    }
}
function openVideo(url) {
    const modal = document.getElementById('vModal');
    const iframe = document.getElementById('vFrame');
    iframe.src = url + "?rel=0&modestbranding=1&showinfo=0"; 
    modal.style.display = "block";
}