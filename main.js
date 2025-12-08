const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-menu");

toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});

const carousel = document.getElementById("carousel")
const carouselItems = document.querySelectorAll(".carousel-item")
const carouselPrevBtn = document.getElementById("carousel-prev")
const carouselNextBtn = document.getElementById("carousel-next")

if (carousel && carouselItems.length > 0) {
  let currentIndex = 0

  function updateCarousel() {
    carouselItems.forEach((item, index) => {
      item.classList.remove("active")
    })

    carouselItems[currentIndex].classList.add("active")

    const itemsPerView = 3
    const offset = currentIndex * (100 / itemsPerView)
    carousel.style.transform = `translateX(-${offset}%)`
  }

  if (carouselNextBtn) {
    carouselNextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % carouselItems.length
      updateCarousel()
    })
  }

  if (carouselPrevBtn) {
    carouselPrevBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length
      updateCarousel()
    })
  }

  // Initialize carousel
  updateCarousel()
}