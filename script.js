/** MOBILE MENU **/
const menuBtn = document.getElementById("menuBtn")
const navLinks = document.getElementById("navLinks")

menuBtn.onclick = () => {
  navLinks.classList.toggle("open")
}

// Close menu when link is clicked
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open")
  })
})

/** SLIDER **/
let index = 0
const slides = document.querySelectorAll(".slide")
const dots = document.querySelectorAll(".dot")
const nextBtn = document.querySelector(".next")
const prevBtn = document.querySelector(".prev")

function showSlide(i) {
  slides.forEach((slide) => slide.classList.remove("active"))
  dots.forEach((dot) => dot.classList.remove("active"))

  slides[i].classList.add("active")
  dots[i].classList.add("active")
}

function nextSlide() {
  index = (index + 1) % slides.length
  showSlide(index)
}

function prevSlideFn() {
  index = (index - 1 + slides.length) % slides.length
  showSlide(index)
}

nextBtn.onclick = nextSlide
prevBtn.onclick = prevSlideFn

// Dot navigation
dots.forEach((dot, i) => {
  dot.onclick = () => {
    index = i
    showSlide(index)
  }
})

// Auto slide every 5 seconds
setInterval(nextSlide, 5000)

document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault()
    const productName = this.closest(".product-card").querySelector(".product-info h3").textContent
    const notification = document.createElement("div")
    notification.textContent = `${productName} added to cart!`
    notification.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background-color: #9b6fa8;
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      z-index: 1000;
      animation: slideIn 0.3s ease;
    `
    document.body.appendChild(notification)
    setTimeout(() => notification.remove(), 2000)
  })
})

document.querySelectorAll(".product-card").forEach((card) => {
  const image = card.querySelector(".product-image")
  const heart = document.createElement("button")
  heart.className = "wishlist-btn"
  heart.textContent = "♡"
  heart.style.cssText = `
    position: absolute;
    top: 10px;
    left: 10px;
    background: rgba(255, 255, 255, 0.9);
    border: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    font-size: 1.2rem;
    cursor: pointer;
    transition: all 0.3s;
    z-index: 5;
  `
  heart.addEventListener("click", function (e) {
    e.stopPropagation()
    this.classList.toggle("active")
    this.textContent = this.classList.contains("active") ? "♥" : "♡"
  })
  image.appendChild(heart)
})
