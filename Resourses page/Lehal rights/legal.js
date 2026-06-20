function openLegalTab(evt, tabName) {
    const tabPanels = document.getElementsByClassName("tab-panel");
    for (let i = 0; i < tabPanels.length; i++) {
        tabPanels[i].style.display = "none";
        tabPanels[i].classList.remove("active");
    }
    const tabBtns = document.getElementsByClassName("sb-tab-btn");
    for (let i = 0; i < tabBtns.length; i++) {
        tabBtns[i].classList.remove("active");
    }

    const targetPanel = document.getElementById(tabName);
    if (targetPanel) {
        targetPanel.style.display = "block";
        targetPanel.classList.add("active");
        evt.currentTarget.classList.add("active");
    }
}