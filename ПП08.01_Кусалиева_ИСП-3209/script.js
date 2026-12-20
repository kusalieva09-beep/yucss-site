document.addEventListener('DOMContentLoaded', () => {
  // Мобильное меню
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('navMenu');
  const navigation = document.querySelector('.navigation');

  menuToggle.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Слайдер главного баннера
  const slides = [...document.querySelectorAll('.slide')];
  const dots = [...document.querySelectorAll('.dot')];
  let currentSlide = 0;
  let sliderTimer;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
  }
  function restartSlider() {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(() => showSlide(currentSlide + 1), 5000);
  }
  document.querySelector('.slider-arrow.prev').addEventListener('click', () => {
    showSlide(currentSlide - 1);
    restartSlider();
  });
  document.querySelector('.slider-arrow.next').addEventListener('click', () => {
    showSlide(currentSlide + 1);
    restartSlider();
  });
  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    showSlide(i);
    restartSlider();
  }));
  restartSlider();

  // Поиск по разделам страницы
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('siteSearch');
  const searchMessage = document.getElementById('searchMessage');

  searchForm.addEventListener('submit', event => {
    event.preventDefault();
    const query = searchInput.value.trim().toLocaleLowerCase('ru');
    if (!query) {
      searchInput.focus();
      return;
    }
    const targets = [...document.querySelectorAll('main h1, main h2, main h3, main p')];
    const found = targets.find(element => element.textContent.toLocaleLowerCase('ru').includes(query));
    if (found) {
      found.scrollIntoView({ behavior: 'smooth', block: 'center' });
      found.classList.add('search-highlight');
      setTimeout(() => found.classList.remove('search-highlight'), 1800);
      searchMessage.textContent = 'Найдено совпадение на странице';
    } else {
      searchMessage.textContent = 'По запросу ничего не найдено';
    }
    searchMessage.classList.add('visible');
    setTimeout(() => searchMessage.classList.remove('visible'), 2200);
  });

  // Кнопка возврата наверх
  const toTop = document.getElementById('toTop');
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('visible', window.scrollY > 350);
  });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
});