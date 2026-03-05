'use strict';

mobileMenu();
function mobileMenu() {
  const burger = document.getElementById('burger');
  const navMenu = document.querySelector('.nav-menu');

  burger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    burger.innerHTML = navMenu.classList.contains('active') 
      ? '<i class="fa fa-times"></i>' 
      : '<i class="fa fa-bars"></i>';
  });
}

anim();
function anim() {
  const blocksObserver = new IntersectionObserver(
    (entries, obsever) => {
      entries.forEach(item => {
        if (item.isIntersecting) {
          item.target.classList.add('start-anim')
        }
      })
    },
    {}
  );

  document
    .querySelectorAll('.animated-js')
    .forEach((block) => blocksObserver.observe(block))
}



function updateTimer() {
  const timer = document.getElementById('counter');

  if (!timer) return;

  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 3); // +3 дня от текущей даты
  endDate.setHours(0, 0, 0, 0); // Установим время на конец дня для точности

  const now = new Date();
  const diff = endDate - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000); // Добавили секунды

  // Обновляем содержимое HTML элементов
  document.getElementById('days').textContent = days.toString().padStart(2, '0');
  document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
  document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
  document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0'); // Добавили секунды
}

// Обновляем таймер каждую секунду
setInterval(updateTimer, 1000);
updateTimer(); // Запускаем первый раз для отображения таймера сразу