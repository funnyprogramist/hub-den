const themeOrder = ["dark", "red", "cyan", "gold"];

const defaultAccounts = [
  {
    username: "admin",
    password: "12345",
    displayName: "Admin",
    role: "Пользователь сайта",
    avatar: "https://via.placeholder.com/140x140.png?text=ADMIN"
  },
  {
    username: "igor",
    password: "qwerty",
    displayName: "Igor",
    role: "Модератор + креатор",
    avatar: "https://via.placeholder.com/140x140.png?text=IGOR"
  }
];

const streamsData = [
  {
    title: "Главный стрим",
    desc: "Актуальный эфир канала. Основная ссылка для зрителей.",
    date: "2026-03-08T20:00:00",
    type: "Эфир",
    isLive: true,
    url: "https://www.youtube.com/@den4ik_den44ik/live",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Стрим канала",
    desc: "Прямой эфир канала для зрителей.",
    date: "2026-03-10T13:00:00",
    type: "Прямой эфир",
    isLive: false,
    url: "https://www.youtube.com/",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Стрим канала",
    desc: "Очередной прямой эфир канала.",
    date: "2026-03-12T13:00:00",
    type: "Прямой эфир",
    isLive: false,
    url: "https://www.youtube.com/",
    image:
      "https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Вечерний стрим",
    desc: "Прямой эфир с общением и активом.",
    date: "2026-03-15T13:00:00",
    type: "Прямой эфир",
    isLive: false,
    url: "https://www.youtube.com/",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Стрим канала",
    desc: "Следующий прямой эфир по графику.",
    date: "2026-03-18T13:00:00",
    type: "Прямой эфир",
    isLive: false,
    url: "https://www.youtube.com/",
    image:
      "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Архив стрима",
    desc: "Прошлый эфир для тех, кто хочет посмотреть запись.",
    date: "2026-02-14T18:00:00",
    type: "Архив",
    isLive: false,
    url: "https://www.youtube.com/",
    image:
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=1200&q=80"
  }
];

let sortNewestFirst = true;
let countdownInterval = null;

const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const scrollProgress = document.getElementById("scrollProgress");
const mouseGlow = document.getElementById("mouseGlow");
const backToTop = document.getElementById("backToTop");

const streamsContainer = document.getElementById("streamsContainer");
const searchInput = document.getElementById("searchInput");
const sortBtn = document.getElementById("sortBtn");

const loginModal = document.getElementById("loginModal");
const openLoginTop = document.getElementById("openLoginTop");
const openLoginBottom = document.getElementById("openLoginBottom");
const closeLoginBtn = document.getElementById("closeLoginBtn");
const modalBackdrop = document.getElementById("modalBackdrop");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const logoutBtn = document.getElementById("logoutBtn");
const authInfo = document.getElementById("authInfo");

const liveStatusText = document.getElementById("liveStatusText");
const liveDot = document.getElementById("liveDot");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const nextStreamText = document.getElementById("nextStreamText");

const profileAvatar = document.getElementById("profileAvatar");
const profileDisplayName = document.getElementById("profileDisplayName");
const profileRoleText = document.getElementById("profileRoleText");
const profileStatusText = document.getElementById("profileStatusText");
const avatarInput = document.getElementById("avatarInput");
const resetAvatarBtn = document.getElementById("resetAvatarBtn");

const profileForm = document.getElementById("profileForm");
const profileNameInput = document.getElementById("profileNameInput");
const profileRoleSelect = document.getElementById("profileRoleSelect");
const profileMessage = document.getElementById("profileMessage");

const passwordForm = document.getElementById("passwordForm");
const oldPasswordInput = document.getElementById("oldPasswordInput");
const newPasswordInput = document.getElementById("newPasswordInput");
const passwordMessage = document.getElementById("passwordMessage");

const accountSwitcher = document.getElementById("accountSwitcher");
const switchAccountBtn = document.getElementById("switchAccountBtn");

function getAccounts() {
  const saved = localStorage.getItem("site-accounts");
  if (saved) return JSON.parse(saved);

  localStorage.setItem("site-accounts", JSON.stringify(defaultAccounts));
  return [...defaultAccounts];
}

function saveAccounts(accounts) {
  localStorage.setItem("site-accounts", JSON.stringify(accounts));
}

function getCurrentUser() {
  const username = localStorage.getItem("current-user");
  if (!username) return null;
  return getAccounts().find((acc) => acc.username === username) || null;
}

function setCurrentUser(username) {
  localStorage.setItem("current-user", username);
  localStorage.setItem("user-auth", "true");
}

function logoutUser() {
  localStorage.removeItem("user-auth");
  localStorage.removeItem("current-user");
}

function applySavedTheme() {
  const savedTheme = localStorage.getItem("site-theme") || "dark";
  body.setAttribute("data-theme", savedTheme);
}

function initThemeSwitcher() {
  if (!themeToggle) return;

  themeToggle.addEventListener("click", () => {
    const current = body.getAttribute("data-theme") || "dark";
    const currentIndex = themeOrder.indexOf(current);
    const nextTheme = themeOrder[(currentIndex + 1) % themeOrder.length];

    body.setAttribute("data-theme", nextTheme);
    localStorage.setItem("site-theme", nextTheme);
  });
}

function formatDateTime(dateString) {
  return new Date(dateString).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getFilteredStreams() {
  const query = (searchInput?.value || "").trim().toLowerCase();
  let items = [...streamsData];

  if (query) {
    items = items.filter((stream) =>
      stream.title.toLowerCase().includes(query) ||
      stream.desc.toLowerCase().includes(query) ||
      stream.type.toLowerCase().includes(query)
    );
  }

  items.sort((a, b) => {
    const first = new Date(a.date).getTime();
    const second = new Date(b.date).getTime();
    return sortNewestFirst ? second - first : first - second;
  });

  return items;
}

function renderStreams() {
  if (!streamsContainer) return;
  const items = getFilteredStreams();

  if (!items.length) {
    streamsContainer.innerHTML = `<div class="stream-empty glass">Ничего не найдено.</div>`;
    return;
  }

  streamsContainer.innerHTML = items
    .map((stream) => {
      const statusText = stream.isLive ? "Сейчас в эфире" : stream.type;
      const statusColorClass = stream.isLive ? "badge-green" : "badge-blue";
      const buttonText = stream.isLive ? "Смотреть сейчас" : "Открыть";

      return `
        <article class="stream-card glass reveal">
          <img class="stream-thumb" src="${stream.image}" alt="${stream.title}" />
          <div class="stream-content">
            <div class="stream-meta">
              <span>${formatDateTime(stream.date)}</span>
              <span class="badge ${statusColorClass}">${statusText}</span>
            </div>
            <h3 class="stream-title">${stream.title}</h3>
            <p class="stream-desc">${stream.desc}</p>
            <div class="stream-actions">
              <a class="btn btn-primary" href="${stream.url}" target="_blank" rel="noopener noreferrer">
                ${buttonText}
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  observeReveals();
}

function initSearchAndSort() {
  if (searchInput) {
    searchInput.addEventListener("input", renderStreams);
  }

  if (sortBtn) {
    sortBtn.addEventListener("click", () => {
      sortNewestFirst = !sortNewestFirst;
      sortBtn.textContent = sortNewestFirst ? "Сначала новые" : "Сначала старые";
      renderStreams();
    });
  }
}

function updateLiveStatus() {
  const currentLive = streamsData.find((stream) => stream.isLive);

  if (currentLive) {
    liveStatusText.textContent = `Статус: сейчас в эфире — ${currentLive.title}`;
    liveDot.classList.add("online");
  } else {
    liveStatusText.textContent = "Статус: сейчас офлайн";
    liveDot.classList.remove("online");
  }
}

/* ===== УМНЫЙ ТАЙМЕР: ПН-ПТ, 13:00 МСК ===== */

function getNextStreamTime() {
  const now = new Date();

  const moscowOffset = 3;
  const localOffset = now.getTimezoneOffset() / -60;
  const diff = moscowOffset - localOffset;

  const moscowTime = new Date(now.getTime() + diff * 60 * 60 * 1000);
  const next = new Date(moscowTime);

  next.setHours(13, 0, 0, 0);

  if (moscowTime >= next) {
    next.setDate(next.getDate() + 1);
  }

  while (next.getDay() === 0 || next.getDay() === 6) {
    next.setDate(next.getDate() + 1);
  }

  return new Date(next.getTime() - diff * 60 * 60 * 1000);
}

function getDayNameRu(day) {
  const names = [
    "Воскресенье",
    "Понедельник",
    "Вторник",
    "Среда",
    "Четверг",
    "Пятница",
    "Суббота"
  ];
  return names[day];
}

function padNumber(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const target = getNextStreamTime();
  const now = new Date();
  const distance = target - now;

  if (distance <= 0) {
    if (daysEl) daysEl.textContent = "00";
    if (hoursEl) hoursEl.textContent = "00";
    if (minutesEl) minutesEl.textContent = "00";
    if (secondsEl) secondsEl.textContent = "00";
    if (nextStreamText) nextStreamText.textContent = "Следующий стрим: скоро";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  if (daysEl) daysEl.textContent = padNumber(days);
  if (hoursEl) hoursEl.textContent = padNumber(hours);
  if (minutesEl) minutesEl.textContent = padNumber(minutes);
  if (secondsEl) secondsEl.textContent = padNumber(seconds);

  const targetForText = new Date(target);
  const dayName = getDayNameRu(targetForText.getDay());

  if (nextStreamText) {
    nextStreamText.textContent = `Следующий стрим: ${dayName}, 13:00 (МСК)`;
  }
}

function initCountdown() {
  updateCountdown();

  if (countdownInterval) {
    clearInterval(countdownInterval);
  }

  countdownInterval = setInterval(updateCountdown, 1000);
}

/* ===== LOGIN / MODAL ===== */

function openModal() {
  loginModal.classList.add("open");
  loginModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  loginModal.classList.remove("open");
  loginModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  loginMessage.textContent = "";
  loginMessage.className = "login-message";
}

function updateAuthUI() {
  const user = getCurrentUser();
  authInfo.textContent = user ? `Выполнен вход: ${user.username}` : "Не выполнен вход";
}

function updateProfileUI() {
  const user = getCurrentUser();

  if (!user) {
    profileAvatar.src = "https://via.placeholder.com/140x140.png?text=USER";
    profileDisplayName.textContent = "Гость";
    profileRoleText.textContent = "Пользователь сайта";
    profileStatusText.textContent = "Вход не выполнен";
    profileNameInput.value = "";
    profileRoleSelect.value = "Пользователь сайта";
    return;
  }

  profileAvatar.src = user.avatar;
  profileDisplayName.textContent = user.displayName || user.username;
  profileRoleText.textContent = user.role || "Пользователь сайта";
  profileStatusText.textContent = `Аккаунт активен: ${user.username}`;
  profileNameInput.value = user.displayName || user.username;
  profileRoleSelect.value = user.role || "Пользователь сайта";
}

function fillAccountSwitcher() {
  const accounts = getAccounts();
  accountSwitcher.innerHTML = accounts
    .map((acc) => `<option value="${acc.username}">${acc.username}</option>`)
    .join("");

  const currentUser = getCurrentUser();
  if (currentUser) {
    accountSwitcher.value = currentUser.username;
  }
}

function initLoginModal() {
  [openLoginTop, openLoginBottom].forEach((button) => {
    if (button) button.addEventListener("click", openModal);
  });

  closeLoginBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const user = getAccounts().find(
      (acc) => acc.username === username && acc.password === password
    );

    if (user) {
      setCurrentUser(user.username);
      loginMessage.textContent = `Успешный вход. Добро пожаловать, ${user.displayName || user.username}!`;
      loginMessage.className = "login-message success";

      updateAuthUI();
      updateProfileUI();
      fillAccountSwitcher();

      setTimeout(() => {
        closeModal();
        loginForm.reset();
      }, 800);
    } else {
      loginMessage.textContent = "Неверный логин или пароль.";
      loginMessage.className = "login-message error";
    }
  });

  logoutBtn.addEventListener("click", () => {
    logoutUser();
    updateAuthUI();
    updateProfileUI();
    fillAccountSwitcher();
  });
}

/* ===== PROFILE ===== */

function initProfileSettings() {
  profileForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const currentUser = getCurrentUser();
    if (!currentUser) {
      profileMessage.textContent = "Сначала войди в аккаунт.";
      profileMessage.className = "settings-message error";
      return;
    }

    const accounts = getAccounts();
    const target = accounts.find((acc) => acc.username === currentUser.username);

    if (!target) return;

    const newName = profileNameInput.value.trim();
    const newRole = profileRoleSelect.value;

    if (newName) target.displayName = newName;
    target.role = newRole;

    saveAccounts(accounts);
    updateProfileUI();
    fillAccountSwitcher();

    profileMessage.textContent = "Профиль сохранён.";
    profileMessage.className = "settings-message success";
  });

  passwordForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const currentUser = getCurrentUser();
    if (!currentUser) {
      passwordMessage.textContent = "Сначала войди в аккаунт.";
      passwordMessage.className = "settings-message error";
      return;
    }

    const oldPassword = oldPasswordInput.value.trim();
    const newPassword = newPasswordInput.value.trim();

    if (!oldPassword || !newPassword) {
      passwordMessage.textContent = "Заполни оба поля.";
      passwordMessage.className = "settings-message error";
      return;
    }

    const accounts = getAccounts();
    const target = accounts.find((acc) => acc.username === currentUser.username);

    if (!target) return;

    if (target.password !== oldPassword) {
      passwordMessage.textContent = "Текущий пароль неверный.";
      passwordMessage.className = "settings-message error";
      return;
    }

    target.password = newPassword;
    saveAccounts(accounts);

    passwordMessage.textContent = "Пароль изменён.";
    passwordMessage.className = "settings-message success";
    passwordForm.reset();
  });

  avatarInput.addEventListener("change", () => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      profileMessage.textContent = "Сначала войди в аккаунт.";
      profileMessage.className = "settings-message error";
      return;
    }

    const file = avatarInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      const accounts = getAccounts();
      const target = accounts.find((acc) => acc.username === currentUser.username);
      if (!target) return;

      target.avatar = e.target.result;
      saveAccounts(accounts);
      updateProfileUI();

      profileMessage.textContent = "Фото обновлено.";
      profileMessage.className = "settings-message success";
    };
    reader.readAsDataURL(file);
  });

  resetAvatarBtn.addEventListener("click", () => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      profileMessage.textContent = "Сначала войди в аккаунт.";
      profileMessage.className = "settings-message error";
      return;
    }

    const accounts = getAccounts();
    const target = accounts.find((acc) => acc.username === currentUser.username);
    if (!target) return;

    target.avatar = "https://via.placeholder.com/140x140.png?text=USER";
    saveAccounts(accounts);
    updateProfileUI();

    profileMessage.textContent = "Фото сброшено.";
    profileMessage.className = "settings-message success";
  });

  switchAccountBtn.addEventListener("click", () => {
    const username = accountSwitcher.value;
    const accounts = getAccounts();
    const target = accounts.find((acc) => acc.username === username);

    if (!target) return;

    setCurrentUser(target.username);
    updateAuthUI();
    updateProfileUI();
    fillAccountSwitcher();

    profileMessage.textContent = `Аккаунт переключён: ${target.username}`;
    profileMessage.className = "settings-message success";
  });
}

/* ===== REVEAL ===== */

function observeReveals() {
  const revealItems = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => {
    if (!item.classList.contains("show")) {
      observer.observe(item);
    }
  });
}

/* ===== NAV ===== */

function initActiveNavOnScroll() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function updateActiveLink() {
    let currentId = "home";

    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;

      if (window.scrollY >= top && window.scrollY < top + height) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();
}

/* ===== SCROLL EFFECTS ===== */

function initScrollEffects() {
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;

    if (scrollTop > 500) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  }

  window.addEventListener("scroll", updateProgress);
  updateProgress();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initMouseGlow() {
  document.addEventListener("mousemove", (e) => {
    mouseGlow.style.left = `${e.clientX}px`;
    mouseGlow.style.top = `${e.clientY}px`;
  });
}

/* ===== START ===== */

document.addEventListener("DOMContentLoaded", () => {
  applySavedTheme();
  renderStreams();
  initSearchAndSort();
  updateLiveStatus();
  initCountdown();
  initLoginModal();
  initProfileSettings();
  initThemeSwitcher();
  updateAuthUI();
  updateProfileUI();
  fillAccountSwitcher();
  observeReveals();
  initActiveNavOnScroll();
  initScrollEffects();
  initMouseGlow();
});
