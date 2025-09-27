// Home slider
let homeSlides = document.querySelectorAll('.home-slider .slide');
let currentHome = 0;
setInterval(() => {
  homeSlides[currentHome].classList.remove('active');
  currentHome = (currentHome + 1) % homeSlides.length;
  homeSlides[currentHome].classList.add('active');
}, 4000);

// Mini sliders for services
document.querySelectorAll('.mini-slider').forEach(slider => {
  let slides = slider.querySelectorAll('.mini-slide');
  let index = 0;
  setInterval(() => {
    slides[index].classList.remove('active');
    index = (index + 1) % slides.length;
    slides[index].classList.add('active');
  }, 3000);
});
