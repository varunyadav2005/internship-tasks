const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    const screen = window.innerHeight;

    if (top < screen - 150) {
      sec.style.opacity = 1;
      sec.style.transform = "translateY(0)";
    }
  });
});



const text = "Frontend Developer | CSE Student | Aspiring Full Stack Developer";
let index = 0;
const speed = 80;

function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing-text").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, speed);
  }
}

window.onload = typeEffect;