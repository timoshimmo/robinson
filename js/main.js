const testimonials = document.querySelectorAll(".testimonial-card");
const nextBtn = document.querySelector(".testimonial-nav.next");
const prevBtn = document.querySelector(".testimonial-nav.prev");

let index = 0;

function showTestimonial(i) {
  testimonials.forEach((card, idx) => {
    card.classList.remove("active");
    if (idx === i) {
      card.classList.add("active");
    }
  });
}

nextBtn.addEventListener("click", () => {
  index = (index + 1) % testimonials.length;
  showTestimonial(index);
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + testimonials.length) % testimonials.length;
  showTestimonial(index);
});

// Initialize
showTestimonial(index);

