// Загрузка сохранений из localStorage или значения по умолчанию
let score = Number(localStorage.getItem('clicker_score')) || 0;
let autoclickers = Number(localStorage.getItem('clicker_autoclickers')) || 0;
let autoclickerCost = Number(localStorage.getItem('clicker_cost')) || 10;

// Элементы DOM
const scoreEl = document.getElementById('score');
const clickBtn = document.getElementById('click-btn');
const buyAutoclickerBtn = document.getElementById('buy-autoclicker');
const autoclickerCostEl = document.getElementById('autoclicker-cost');
const autoclickerCountEl = document.getElementById('autoclicker-count');

// Сохранение текущего состояния в браузер
function saveGame() {
  localStorage.setItem('clicker_score', score);
  localStorage.setItem('clicker_autoclickers', autoclickers);
  localStorage.setItem('clicker_cost', autoclickerCost);
}

// Обновление элементов интерфейса
function updateUI() {
  scoreEl.textContent = Math.floor(score);
  autoclickerCostEl.textContent = `Цена: ${autoclickerCost}`;
  autoclickerCountEl.textContent = autoclickers;
  buyAutoclickerBtn.disabled = score < autoclickerCost;
}

// Обработчик ручного клика
clickBtn.addEventListener('click', () => {
  score += 1;
  saveGame();
  updateUI();
});

// Обработчик покупки авто-кликера
buyAutoclickerBtn.addEventListener('click', () => {
  if (score >= autoclickerCost) {
    score -= autoclickerCost;
    autoclickers += 1;
    autoclickerCost = Math.floor(autoclickerCost * 1.5);
    saveGame();
    updateUI();
  }
});

// Автоматическое начисление очков каждую секунду
setInterval(() => {
  if (autoclickers > 0) {
    score += autoclickers;
    saveGame();
    updateUI();
  }
}, 1000);

// Первоначальный вывод данных при открытии страницы
updateUI();