// === Прелоадер и стартовая анимация ===
window.addEventListener("load", () => {
  // Получаем элементы страницы
  const preloader = document.getElementById("preloader"); // прелоадер
  const bgVideo = document.getElementById("bg-video"); // видео фон
  const sidebar = document.getElementById("sidebar"); // боковое меню
  const logo = document.querySelector(".logo h2"); // логотип в сайдбаре
  const h1 = preloader.querySelector("h1"); // текст в прелоадере
  const hero = document.querySelector(".hero"); // главный блок hero

  // === Анимация букв в прелоадере ===
  // Разбиваем текст на буквы и оборачиваем их в span с задержкой анимации
  h1.innerHTML = h1.textContent
    .split("")
    .map(letter => `<span>${letter}</span>`)
    .map((letter, i) => `<span style="animation-delay:${i * 0.1}s">${letter}</span>`)
    .join("");

  // Задержка перед запуском анимации исчезновения прелоадера
  setTimeout(() => {
    preloader.classList.add("fade-out"); // скрываем прелоадер
    bgVideo.style.opacity = "1"; // делаем видео видимым
    sidebar.classList.add("active"); // показываем сайдбар
    logo.classList.add("visible"); // показываем логотип
    hero.classList.add("visible"); // показываем hero

    // Запуск эффекта печатающейся машинки
    typeWriter('.typewriter', 80, 300, true);
  }, 2500); // 2.5 секунды
});

// === Кастомный аудиоплеер ===
const playButtons = document.querySelectorAll(".play-btn"); // кнопки проигрывания
let currentAudio = null; // текущий аудио объект
let currentProgress = null; // текущий прогресс бар

playButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const audioSrc = btn.dataset.audio; // получаем путь к аудио из data-атрибута

    // Если уже проигрывается эта же песня
    if (currentAudio && currentAudio.src.includes(audioSrc)) {
      if (currentAudio.paused) {
        currentAudio.play(); // продолжаем воспроизведение
        btn.innerHTML = '<i class="fas fa-pause"></i>'; // меняем иконку
      } else {
        currentAudio.pause(); // ставим на паузу
        btn.innerHTML = '<i class="fas fa-play"></i>';
      }
      return;
    }

    // Если уже есть другое аудио, останавливаем его
    if (currentAudio) {
      currentAudio.pause();
      document.querySelectorAll(".play-btn").forEach(b => (b.innerHTML = '<i class="fas fa-play"></i>'));
      if (currentProgress) currentProgress.style.width = "0%"; // сбрасываем прогресс
    }

    // Создаем новый аудио объект
    const audio = new Audio(audioSrc);
    const progress = btn.parentElement.querySelector(".progress");
    currentAudio = audio;
    currentProgress = progress;

    btn.innerHTML = '<i class="fas fa-pause"></i>';
    audio.play();

    // Обновление прогресс-бара при воспроизведении
    audio.addEventListener("timeupdate", () => {
      const percent = (audio.currentTime / audio.duration) * 100;
      progress.style.width = `${percent}%`;
    });

    // Когда песня заканчивается, сбрасываем кнопку и прогресс
    audio.addEventListener("ended", () => {
      btn.innerHTML = '<i class="fas fa-play"></i>';
      progress.style.width = "0%";
    });
  });
});

// === Плавный скролл по якорям ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId.startsWith("#") && targetId.length > 1) {
      e.preventDefault(); // отменяем стандартный переход
      document.querySelector(targetId).scrollIntoView({
        behavior: "smooth" // плавная прокрутка
      });
    }
  });
});

// === Анимация появления блоков при скролле ===
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal"); // все элементы с классом reveal
  const windowHeight = window.innerHeight;
  const elementVisible = 120; // порог появления

  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - elementVisible) {
      el.classList.add("active"); // показываем блок
    } else {
      el.classList.remove("active"); // скрываем блок
    }
  });
}

window.addEventListener("scroll", revealOnScroll); // вызываем при скролле
revealOnScroll(); // первый запуск

// === Эффект печатающейся машинки ===
function typeWriter(targetSelector, speed = 80, startDelay = 400, keepCursor = true) {
  const el = document.querySelector(targetSelector);
  if (!el) return;

  const fullText = el.textContent.trim();
  el.textContent = ""; // очищаем текст
  el.classList.remove("blink"); // убираем курсор

  let i = 0;
  setTimeout(async () => {
    while (i < fullText.length) {
      el.textContent += fullText[i]; // добавляем по одной букве
      i++;
      const jitter = Math.random() * 60 - 20; // случайная задержка
      await new Promise(r => setTimeout(r, Math.max(20, speed + jitter)));
    }
    if (keepCursor) {
      el.classList.add("blink"); // мигающий курсор
    } else {
      el.style.borderRight = "none"; // скрываем курсор
    }
  }, startDelay);
}

// === Модальное окно "Спасибо за обращение" ===
const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // отменяем стандартную отправку

    // создаем модальное окно
    const modal = document.createElement("div");
    modal.classList.add("thank-modal");
    modal.innerHTML = `
      <div class="thank-content">
        <h2>Thank You!</h2>
      </div>
    `;
    document.body.appendChild(modal);

    // показываем с небольшой задержкой
    setTimeout(() => modal.classList.add("active"), 50);

    // через 2.5 секунды скрываем модалку и удаляем из DOM
    setTimeout(() => {
      modal.classList.remove("active");
      setTimeout(() => modal.remove(), 600);
      form.reset(); // очищаем форму
    }, 2500);
  });
}
