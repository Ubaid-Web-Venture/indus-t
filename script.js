let slides = document.querySelectorAll(".slide");
let index = 0;

/* NEXT / PREV */
function changeSlide(step) {
  slides[index].classList.remove("active");
  index = (index + step + slides.length) % slides.length;
  slides[index].classList.add("active");
}

/* AUTO SLIDE */
setInterval(() => {
  changeSlide(1);
}, 6000);
