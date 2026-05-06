let index = 0;
const slides = document.querySelector(".slides");
const total = document.querySelectorAll(".slides img").length;

document.getElementById("next").onclick = () => {
  index = (index + 1) % total;
  slides.style.transform = `translateX(-${index * 100}%)`;
};

document.getElementById("prev").onclick = () => {
  index = (index - 1 + total) % total;
  slides.style.transform = `translateX(-${index * 100}%)`;
};