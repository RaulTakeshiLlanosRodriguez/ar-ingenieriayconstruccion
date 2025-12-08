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

  function getItemsPerView() {
    if (window.innerWidth <= 768) {
      return 1 // Mobile: show 1 item
    } else {
      return 3 // Desktop: show 3 items
    }
  }

  function updateCarousel() {
    const itemsPerView = getItemsPerView()
    const isMobile = itemsPerView === 1

    carouselItems.forEach((item, index) => {
      item.classList.remove("active")
    })

    carouselItems[currentIndex].classList.add("active")

    // Mobile: offset by 100% per item (since each item is 100% width)
    // Desktop: offset by 33.333% per item
    let offset
    if (isMobile) {
      offset = currentIndex * 100
      console.log("[v0] Mobile mode - Index:", currentIndex, "Offset:", offset)
    } else {
      offset = currentIndex * (100 / itemsPerView)
      console.log("[v0] Desktop mode - Index:", currentIndex, "Offset:", offset)
    }

    carousel.style.transform = `translateX(-${offset}%)`
  }

  if (carouselNextBtn) {
    carouselNextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % carouselItems.length
      console.log("[v0] Next clicked - new index:", currentIndex)
      updateCarousel()
    })
  }

  if (carouselPrevBtn) {
    carouselPrevBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length
      console.log("[v0] Prev clicked - new index:", currentIndex)
      updateCarousel()
    })
  }

  window.addEventListener("resize", () => {
    console.log("[v0] Window resized")
    updateCarousel()
  })

  // Initialize carousel
  updateCarousel()
}