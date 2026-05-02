// =========================
// MENU MOBILE
// =========================

const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

toggle.addEventListener("click", () => {

  menu.classList.toggle("active");

  if(menu.classList.contains("active")) {
    menu.style.display = "flex";
    menu.style.flexDirection = "column";
  } else {
    menu.style.display = "none";
  }

});

// =========================
// HEADER SCROLL
// =========================

window.addEventListener("scroll", () => {

  const header = document.getElementById("header");

  if(window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

});

// =========================
// SCROLL REVEAL
// =========================

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {

  const windowHeight = window.innerHeight;

  reveals.forEach(el => {

    const elementTop = el.getBoundingClientRect().top;

    if(elementTop < windowHeight - 100) {
      el.classList.add("active");
    }

  });

}

window.addEventListener("scroll", revealOnScroll);

// =========================
// FILTRO DAS RECEITAS
// =========================

const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".receita-card");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    // REMOVE BOTÃO ATIVO
    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    // ADICIONA BOTÃO ATIVO
    button.classList.add("active");

    // PEGA CATEGORIA
    const filter = button.getAttribute("data-filter");

    // FILTRA CARDS
    cards.forEach(card => {

      const category = card.getAttribute("data-category");

      if(filter === "all" || filter === category) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }

    });

  });

});