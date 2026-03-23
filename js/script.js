const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 24) {
    header.classList.add("show");
  } else {
    header.classList.remove("show");
  }
});


const thumbnails = document.querySelectorAll(".thumbnail-row img");
const mainImage = document.getElementById("mainImage");
thumbnails.forEach((img) => {
  img.addEventListener("click", () => {
    mainImage.src = img.src;
  });
});


const accordionButtons = document.querySelectorAll(".accordion-btn");
accordionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    accordionButtons.forEach((item) => {
      if (item !== btn) {
        item.classList.remove("active");
        const sibling = item.nextElementSibling;
        if (sibling) sibling.classList.remove("show");
      }
    });
    const panel = btn.nextElementSibling;
    btn.classList.toggle("active");
    panel.classList.toggle("show");
  });
});


const tabs = document.querySelectorAll(".tab");
const tabPanels = document.querySelectorAll(".tab-content");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tabPanels.forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    const targetPanel = document.getElementById(tab.dataset.target);
    if (targetPanel) {
      targetPanel.classList.add("active");
    }
  });
});