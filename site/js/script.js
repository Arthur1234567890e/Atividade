// Carrossel simples para o portal
document.addEventListener('DOMContentLoaded', function () {
  const slides = document.querySelectorAll('.slide');
  if (!slides.length) return;
  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('show', i === index);
    });
  }

  // Exibe slide inicial
  showSlide(currentIndex);

  // Avança slides automaticamente a cada 5 segundos
  setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }, 5000);
});