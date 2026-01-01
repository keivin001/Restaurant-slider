// menu bar
let menu = document.querySelector("#menu-bars");
let navbar = document.querySelector(".navbar");
let section = document.querySelector("section");
let navLinks = document.querySelectorAll("header .navbar a");

document.querySelector("#menu-bars").onclick = () => {
  document.querySelector(".navbar").classList.toggle("active");
}
window.onscroll = () => {

  menu.classList.remove("close-search");
  navbar.classList.remove("active");
  section.forEach(sec => {
    let top = window.scrollY;
    let height = sec.offsetHeight;
    let offset = sec.offsetTop - 150;
    let id = sec.getAttribute('id');

    if(top => offset  && top <  offset + height) {
      navLinks.forEach(links => {
        links.classList.remove('active');
        document.querySelectorAll("header .navbar a[href*='+id+']").classList.add('active');

      });
    }
  });
}

// Search form toggle
document.querySelector('#search-icon').onclick = () => {
  document.querySelector('#search-form').classList.toggle('active');
}

document.querySelector('#close-search').onclick = () => {
  document.querySelector('#search-form').classList.remove('active');
}

// Swiper slider
var swiper = new Swiper(".home-slider", {
  spaceBetween: 30,
  centeredSlides: true,
  loop: true,
  autoplay: {
    delay: 7500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

var swiper = new Swiper(".review-slider", {
  spaceBetween: 20,
  centeredSlides: true,
  autoplay: {
    delay: 7500,
    disableOnInteraction: false,
  },
  loop:true,
  breakpoints: {
    0: {
      slidesPreView: 1,
    }, 
    640: {
      slidesPreView: 2,
    },
    768: {
      slidesPreView: 2,
    },
    1024: {
      slidesPreView: 3,
    },
  },
});
function loader() {
  document.querySelector(".loader-container").classList.add("fade-out");
}
function fadeOut() {
  setInterval(loader, 1000);
}
window.onload =  fadeOut;